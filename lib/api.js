const P1_URL = "/api/p1";
const P2_URL = "/api/p2";

// ---------------- TOKEN HELPERS ----------------

function getToken() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem("access_token") || "";
}

function getPlayerId() {
  try {
    const token = getToken();

    if (!token) return null;

    const payload = JSON.parse(atob(token.split(".")[1]));

    return payload.sub;

  } catch (err) {

    console.error("PLAYER ID ERROR:", err);

    return null;
  }
}

// ---------------- PERSON 1 APIs ----------------

export async function login(email, password) {

  try {

    const res = await fetch(`${P1_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password
      })
    });

    const text = await res.text();

    console.log("LOGIN RAW:", text);

    const data = JSON.parse(text);

    const token =
      data?.session?.access_token ||
      data?.data?.session?.access_token ||
      data?.access_token;

    console.log("TOKEN:", token);

    if (token) {
      localStorage.setItem("access_token", token);
    }

    return data;

  } catch (err) {

    console.error("LOGIN ERROR:", err);

    return {
      error: err.message
    };
  }
}

export async function getMatchmaking() {

  try {

    const token = getToken();

    console.log("MATCH TOKEN:", token);

    const res = await fetch(`${P1_URL}/api/matchmaking`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const text = await res.text();

    console.log("MATCH RAW:", text);

    return JSON.parse(text);

  } catch (err) {

    console.error("MATCH ERROR:", err);

    return {
      error: err.message
    };
  }
}

export async function getArenas() {
  try {
    const res = await fetch(`${P1_URL}/api/arenas`);
    const text = await res.text();
    return JSON.parse(text);
  } catch (err) {
    console.error("ARENAS ERROR:", err);
    return { error: err.message };
  }
}

export async function getArenaSlots(arenaId) {
  try {
    const res = await fetch(`${P1_URL}/api/arenas/${arenaId}/slots`);
    const text = await res.text();
    return JSON.parse(text);
  } catch (err) {
    console.error("SLOTS ERROR:", err);
    return { error: err.message };
  }
}

export async function createBooking(bookingData) {

  try {

    const token = getToken();

    console.log("BOOKING TOKEN:", token);

    const res = await fetch(`${P1_URL}/api/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(bookingData)
    });

    const text = await res.text();

    console.log("BOOKING RAW:", text);

    return JSON.parse(text);

  } catch (err) {

    console.error("BOOKING ERROR:", err);

    return {
      error: err.message
    };
  }
}

// ---------------- PERSON 2 APIs ----------------

export async function logMatch(matchData) {

  try {

    const res = await fetch(`${P2_URL}/api/match-log`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(matchData)
    });

    const text = await res.text();

    console.log("MATCH LOG RAW:", text);

    return JSON.parse(text);

  } catch (err) {

    console.error("MATCH LOG ERROR:", err);

    return {
      error: err.message
    };
  }
}

export async function submitReview(reviewData) {

  try {

    const res = await fetch(`${P2_URL}/api/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`
      },
      body: JSON.stringify(reviewData)
    });

    const text = await res.text();

    console.log("REVIEW RAW:", text);

    return JSON.parse(text);

  } catch (err) {

    console.error("REVIEW ERROR:", err);

    return {
      error: err.message
    };
  }
}

export async function getPlayerJournal() {

  try {

    const playerId = getPlayerId();

    const res = await fetch(
      `${P2_URL}/api/player/${playerId}/journal`,
      {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      }
    );

    const text = await res.text();

    console.log("JOURNAL RAW:", text);

    return JSON.parse(text);

  } catch (err) {

    console.error("JOURNAL ERROR:", err);

    return {
      error: err.message
    };
  }
}