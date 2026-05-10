import { createClient } from "@supabase/supabase-js";
import neo4j from "neo4j-driver";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const driver = neo4j.driver(
  "bolt://localhost:7687",
  neo4j.auth.basic("neo4j", "password123")
);

export async function POST(request, { params }) {
  const path = (await params).path.join("/");
  const body = await request.json().catch(() => ({}));

  // LOGIN
  if (path === "auth/login") {
    const { email, password } = body;
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return Response.json({ error: error.message }, { status: 401 });
    return Response.json(data);
  }

  // CREATE BOOKING
  if (path === "api/bookings") {
    const token = request.headers.get("Authorization")?.split("Bearer ")[1];
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) return Response.json({ error: "Invalid token" }, { status: 401 });

    const { slot_id } = body;
    const { data, error } = await supabase
      .from("bookings")
      .insert({
        slot_id: slot_id,
        user_id: user.id,
        status: "pending"
      })
      .select();

    if (error) return Response.json({ error: error.message }, { status: 500 });
    return Response.json(data);
  }

  return Response.json({ error: "Not found" }, { status: 404 });
}

export async function GET(request, { params }) {
  const path = (await params).path.join("/");
  const token = request.headers.get("Authorization")?.split("Bearer ")[1];

  // MATCHMAKING
  if (path === "api/matchmaking") {
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) return Response.json({ error: "Invalid token" }, { status: 401 });

    const session = driver.session();
    try {
      const result = await session.run(
        `MATCH (p1:Player)-[r:SIMILAR_LEVEL]-(p2:Player)
         WHERE p1.user_id = $userId
         RETURN p2.name AS player2, r.elo_delta AS eloDelta, p2.sport AS sport, p2.skill_tier AS skill, p2.location_zone AS location
         LIMIT 10`,
         { userId: user.id }
      );
      const matches = result.records.map(r => ({
        player1: user.email?.split("@")[0] || "You",
        player2: r.get("player2"),
        eloDelta: r.get("eloDelta"),
        sport: r.get("sport"),
        skill: r.get("skill") ? r.get("skill").toNumber() : null,
        location: r.get("location")
      }));
      return Response.json(matches);
    } catch (err) {
      return Response.json({ error: err.message }, { status: 500 });
    } finally {
      await session.close();
    }
  }

  // ARENAS
  if (path === "api/arenas") {
    const session = driver.session();
    try {
      const result = await session.run(
        `MATCH (a:Arena) 
         RETURN a.arena_id AS id, a.name AS name, a.address AS address, a.sport_types AS sports`
      );
      const arenas = result.records.map(r => ({
        id: r.get("id"),
        name: r.get("name"),
        address: r.get("address"),
        sports: r.get("sports")
      }));
      return Response.json(arenas);
    } catch (err) {
      return Response.json({ error: err.message }, { status: 500 });
    } finally {
      await session.close();
    }
  }

  // ARENA DETAILS & SLOTS
  if (path.startsWith("api/arenas/") && path.endsWith("/slots")) {
    const arenaId = path.split("/")[2];
    const session = driver.session();
    try {
      const result = await session.run(
        `MATCH (a:Arena {arena_id: $arenaId})<-[:MAPPED_TO]-(c:Court)<-[:SCHEDULED_FOR]-(t:TimeSlot)
         WHERE t.status = 'available' OR t.status = 'booked' OR t.status IS NULL
         RETURN c.court_id AS courtId, c.court_name AS courtName, c.surface_type AS surface,
                t.timeslot_id AS slotId, t.starts_at AS startsAt, t.ends_at AS endsAt, t.price_cents AS priceCents, t.status AS status`,
        { arenaId }
      );
      
      // Wait, in the cypher query: Court has `arena_id`.
      // So the query should be: MATCH (c:Court {arena_id: $arenaId})<-[:SCHEDULED_FOR]-(t:TimeSlot) ... 
      // Actually, looking at the user's cypher, they didn't create relationship edges between Court and Arena, they just stored `arena_id` on Court.
      // And `court_id` on TimeSlot.
      const correctResult = await session.run(
        `MATCH (c:Court {arena_id: $arenaId})
         OPTIONAL MATCH (t:TimeSlot {court_id: c.court_id})
         RETURN c.court_id AS courtId, c.court_name AS courtName, c.surface_type AS surface,
                t.timeslot_id AS slotId, toString(t.starts_at) AS startsAt, toString(t.ends_at) AS endsAt, t.price_cents AS priceCents, t.status AS status`
      );

      const slots = correctResult.records.map(r => ({
        courtId: r.get("courtId"),
        courtName: r.get("courtName"),
        surface: r.get("surface"),
        slotId: r.get("slotId"),
        startsAt: r.get("startsAt"),
        endsAt: r.get("endsAt"),
        priceCents: r.get("priceCents") ? r.get("priceCents").toNumber() : null,
        status: r.get("status")
      })).filter(s => s.slotId);

      return Response.json(slots);
    } catch (err) {
      return Response.json({ error: err.message }, { status: 500 });
    } finally {
      await session.close();
    }
  }

  return Response.json({ error: "Not found" }, { status: 404 });
}