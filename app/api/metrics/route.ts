import { NextResponse } from "next/server";
import { getDashboardMock } from "@/lib/mock";

export async function GET() {
  return NextResponse.json(getDashboardMock());
}
