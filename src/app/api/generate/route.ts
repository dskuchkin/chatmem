import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { ChatProject } from "@/lib/types";
import { synthesizeProject } from "@/lib/synthesize";
import { buildChatVideoProps } from "@/lib/timeline";
import { renderChatVideo } from "@/lib/render";

export const runtime = "nodejs";
export const maxDuration = 800;

export async function POST(req: NextRequest) {
  let body: { project?: ChatProject };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid JSON" }, { status: 400 });
  }

  const project = body.project;
  if (!project || !project.messages?.length) {
    return NextResponse.json(
      { error: "project with at least one message is required" },
      { status: 400 },
    );
  }

  try {
    // 1) voice every message
    const voiced = await synthesizeProject(project);
    // 2) build the deterministic timeline / composition props
    const props = buildChatVideoProps(project, voiced);
    // 3) render to public/generated
    const id = crypto.randomUUID();
    const dir = path.join(process.cwd(), "public", "generated");
    fs.mkdirSync(dir, { recursive: true });
    const outPath = path.join(dir, `${id}.mp4`);
    await renderChatVideo(props, outPath);

    return NextResponse.json({
      url: `/generated/${id}.mp4`,
      durationInFrames: props.durationInFrames,
      fps: props.fps,
    });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : String(e) },
      { status: 500 },
    );
  }
}
