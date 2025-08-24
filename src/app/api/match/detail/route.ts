
import { NextRequest, NextResponse } from "next/server";
export async function GET(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id")
    const res = await fetch(
      `http://localhost:1337/api/matches?filters[id][$eq]=${id}
        &populate[team_ones][fields][0]=TeamName
        &populate[team_ones][populate][TeamLogo][fields][0]=url
        &populate[team_twos][fields][0]=TeamName
        &populate[goal_scorer][fields][0]=minuteOfScore
        &populate[goal_scorer][fields][1]=Name
        &populate[goal_scorer][populate][team][fields][0]=TeamName
`,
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
