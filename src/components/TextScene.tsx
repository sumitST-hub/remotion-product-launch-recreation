import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

type TextSceneProps = {
  text: string;
  fontSize?: number;
};

export const TextScene = ({ text, fontSize = 35 }: TextSceneProps) => {
  const frame = useCurrentFrame();

  const isProjectSentence = text === "I'm looking to work on your projects.";

  /*
   * FRAME 290–334
   * Word-by-word appearance from the reference.
   */
  if (isProjectSentence) {
    let visibleText = "I'm looking to";

    if (frame >= 8 && frame < 14) {
      visibleText = "I'm looking to work on your";
    }

    if (frame >= 14) {
      visibleText = "I'm looking to work on your projects.";
    }

    return (
      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            color: "#171219",
            fontFamily: "Arial, Helvetica, sans-serif",
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: "-0.35px",
            whiteSpace: "nowrap",
            textAlign: "center",
          }}
        >
          {visibleText}
        </div>
      </AbsoluteFill>
    );
  }

  /*
   * Later text scenes:
   * The reference starts oversized/cropped and quickly settles
   * into the final centered size.
   */

  const progress = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = interpolate(progress, [0, 1], [2.55, 1]);

  const translateX = interpolate(progress, [0, 1], [-85, 0]);

  const opacity = interpolate(frame, [0, 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          color: "white",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize,
          fontWeight: 700,
          letterSpacing: "-1.5px",
          whiteSpace: "nowrap",
          opacity,
          transform: `translateX(${translateX}px) scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};
