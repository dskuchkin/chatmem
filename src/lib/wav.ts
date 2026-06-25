// Tiny WAV helpers (Node/server only). Avoids pulling ffprobe into the runtime:
// we only ever deal with short PCM/WAV clips here.

export { estimateSpeechSeconds } from "./estimate";

/** Parse the duration (seconds) of a PCM WAV buffer from its header. */
export function wavDurationSeconds(buf: Buffer): number {
  // RIFF header sanity check.
  if (buf.length < 44 || buf.toString("ascii", 0, 4) !== "RIFF") {
    return 0;
  }
  let offset = 12; // skip "RIFF" + size + "WAVE"
  let byteRate = 0;
  let dataSize = 0;

  while (offset + 8 <= buf.length) {
    const chunkId = buf.toString("ascii", offset, offset + 4);
    const chunkSize = buf.readUInt32LE(offset + 4);
    if (chunkId === "fmt ") {
      byteRate = buf.readUInt32LE(offset + 16);
    } else if (chunkId === "data") {
      dataSize = chunkSize;
      break;
    }
    offset += 8 + chunkSize + (chunkSize % 2); // chunks are word-aligned
  }

  if (byteRate <= 0 || dataSize <= 0) return 0;
  return dataSize / byteRate;
}

/** Generate a mono 16-bit PCM WAV of `seconds` of silence. */
export function makeSilenceWav(seconds: number, sampleRate = 22050): Buffer {
  const numSamples = Math.max(1, Math.round(seconds * sampleRate));
  const dataSize = numSamples * 2; // 16-bit mono
  const buf = Buffer.alloc(44 + dataSize);

  buf.write("RIFF", 0, "ascii");
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write("WAVE", 8, "ascii");
  buf.write("fmt ", 12, "ascii");
  buf.writeUInt32LE(16, 16); // PCM fmt chunk size
  buf.writeUInt16LE(1, 20); // audio format = PCM
  buf.writeUInt16LE(1, 22); // channels
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28); // byte rate
  buf.writeUInt16LE(2, 32); // block align
  buf.writeUInt16LE(16, 34); // bits per sample
  buf.write("data", 36, "ascii");
  buf.writeUInt32LE(dataSize, 40);
  // samples already zero-filled => silence

  return buf;
}

export function bufferToDataUri(buf: Buffer, mime: string): string {
  return `data:${mime};base64,${buf.toString("base64")}`;
}
