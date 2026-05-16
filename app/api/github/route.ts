import { NextResponse } from "next/server";
import { getGitHubMock } from "@/lib/mock";

export async function GET() {
  return NextResponse.json(getGitHubMock());
}
