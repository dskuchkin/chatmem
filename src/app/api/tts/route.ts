import { NextRequest, NextResponse } from "next/server";
import { getTtsProvider } from "@/lib/tts";
import { Voice } from "@/lib/tts/types";

export const runtime = "nodejs";
export const maxDuration = 300;

export async function POST(req: NextRequest) {
  let body: { text?: string; voice?: Voice };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid JSON" }, { status: 400 });
  }

  const { text, voice } = body;
  if (!text || !voice) {
    return NextResponse.json(
      { error: "text and voice are required" },
      { status: 400 },
    );
  }

  try {
    const result = await getTtsProvider().synthesize(text, voice);
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : String(e) },
      { status: 500 },
    );
  }
}
