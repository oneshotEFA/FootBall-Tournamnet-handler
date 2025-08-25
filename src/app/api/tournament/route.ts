import { NextResponse } from "next/server";
export async function GET() {
  try {
    const res = await fetch(`${process.env.STRAPI_URL}/api/tournaments`, {
      headers: {
        Authorization: `Bearer ${process.env.readOnlyToken}`,
      },
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.log(error);
  }
}
