import { NextRequest, NextResponse } from "next/server";
export async function GET(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id");
    const res = await fetch(
      `http://localhost:1337/api/matches?filters[tournaments][id][$eq]=${id}&populate=team_ones&populate=team_twos`,
      {
        headers: {
          Authorization: `Bearer ${process.env.readOnlyToken}`,
        },
      }
    );
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.log(error);
  }
}
