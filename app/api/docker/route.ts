import { NextResponse } from "next/server";
import { getDockerMock } from "@/lib/mock";

export async function GET() {
  return NextResponse.json({
    generatedAt: new Date().toISOString(),
    services: getDockerMock(),
  });
}
