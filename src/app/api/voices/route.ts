import { NextRequest, NextResponse } from "next/server";
import { getTtsProvider, activeProviderName } from "@/lib/tts";
import { catalogForProvider } from "@/lib/tts/voices";
import { Voice } from "@/lib/tts/types";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") || undefined;
  const provider = getTtsProvider();

  let results: Voice[] = [];
  try {
    results = await provider.listVoices(q);
  } catch {
    results = [];
  }

  return NextResponse.json({
    provider: activeProviderName(),
    catalog: catalogForProvider(activeProviderName()),
    results,
  });
}
