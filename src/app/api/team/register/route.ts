import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { data } = await req.json();
    console.log(data);
    const res = await fetch(`${process.env.STRAPI_URL}/api/teams`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.createTeam}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ data }),
    });

    const result = await res.json();
    return new Response(JSON.stringify(result), { status: res.status });
  } catch (error: any) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Server error" }), {
      status: 500,
    });
  }
}
