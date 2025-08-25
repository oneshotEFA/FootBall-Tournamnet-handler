import { NextRequest, NextResponse } from "next/server";
export async function GET(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id");
    const res = await fetch(
      `${process.env.STRAPI_URL}/api/teams?filters[id][$eq]=${id}&populate=players`,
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
