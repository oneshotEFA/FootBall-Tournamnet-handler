import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const TeamName = req.nextUrl.searchParams.get("TeamName");

    if (!TeamName) {
      return NextResponse.json(
        { error: "TeamName query parameter is required" },
        { status: 400 }
      );
    }

    const res = await fetch(
      `${process.env.STRAPI_URL}/api/teams?filters[TeamName][$eqi]=${encodeURIComponent(TeamName)}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.readOnlyToken}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to check team name" },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json({ exists: data.data.length > 0 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
