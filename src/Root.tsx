import React from "react";
import { Composition } from "remotion";
import "@fontsource/archivo-black/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import { IAVideo } from "./Video";
import { VIDEO } from "./theme";
import timing from "./timing.json";

export const RemotionRoot: React.FC = () => (
  <Composition id="IAVideo" component={IAVideo} width={VIDEO.width} height={VIDEO.height} fps={VIDEO.fps}
    durationInFrames={Math.round((timing.duration + VIDEO.tail) * VIDEO.fps)} />
);
