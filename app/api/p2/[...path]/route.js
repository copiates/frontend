const BASE_URL = "http://localhost:3000";

export async function POST(request, { params }) {
  const path = (await params).path.join("/");
  const body = await request.text();

  const res = await fetch(`${BASE_URL}/${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": request.headers.get("Authorization") || ""
    },
    body
  });

  const data = await res.text();
  return new Response(data, {
    status: res.status,
    headers: { "Content-Type": "application/json" }
  });
}

export async function GET(request, { params }) {
  const path = (await params).path.join("/");

  const res = await fetch(`${BASE_URL}/${path}`, {
    headers: {
      "Authorization": request.headers.get("Authorization") || ""
    }
  });

  const data = await res.text();
  return new Response(data, {
    status: res.status,
    headers: { "Content-Type": "application/json" }
  });
}