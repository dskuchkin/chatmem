import path from "path";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import { ChatVideoProps } from "./types";

// Bundling the Remotion project is expensive, so do it once per server process.
let bundlePromise: Promise<string> | null = null;

function getBundle(): Promise<string> {
  if (!bundlePromise) {
    const entryPoint = path.join(process.cwd(), "src", "remotion", "index.ts");
    bundlePromise = bundle({ entryPoint });
  }
  return bundlePromise;
}

export async function renderChatVideo(
  props: ChatVideoProps,
  outputLocation: string,
): Promise<void> {
  const serveUrl = await getBundle();

  const composition = await selectComposition({
    serveUrl,
    id: "ChatVideo",
    inputProps: props,
  });

  const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE || undefined;

  await renderMedia({
    composition,
    serveUrl,
    codec: "h264",
    outputLocation,
    inputProps: props,
    browserExecutable,
    concurrency: Number(process.env.REMOTION_CONCURRENCY || 2),
    // Reasonable defaults for portrait social video.
    crf: 20,
  });
}
