import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  return NextResponse.json({
    ok: Boolean(body?.name && body?.email && body?.message),
    message: "Thanks. In demo mode this message was not sent anywhere.",
  });
}
