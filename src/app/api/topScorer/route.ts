import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id");
    const res = await fetch(
      `${process.env.STRAPI_URL}/api/goal-scorers?populate=*&filters[matchRelation][tournaments][id][$eq]=${id}&pagination[pageSize]=1000`,
      {
        headers: {
          Authorization: `Bearer ${process.env.readOnlyToken}`,
        },
      }
    );
    const data = await res.json();

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
