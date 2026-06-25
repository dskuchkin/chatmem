"use client";

import React from "react";
import { Player } from "@remotion/player";
import { ChatVideo } from "@/remotion/ChatVideo";
import { ChatVideoProps, VIDEO_HEIGHT, VIDEO_WIDTH } from "@/lib/types";

export default function Preview({ props }: { props: ChatVideoProps }) {
  return (
    <Player
      component={ChatVideo}
      inputProps={props}
      durationInFrames={Math.max(1, props.durationInFrames)}
      fps={props.fps}
      compositionWidth={VIDEO_WIDTH}
      compositionHeight={VIDEO_HEIGHT}
      className="player"
      controls
      loop
      // enough audio tags for several overlapping messages
      numberOfSharedAudioTags={8}
    />
  );
}
