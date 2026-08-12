import { interpolate, useCurrentFrame } from "remotion";

export const Introduction = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const letterSpacing = interpolate(frame, [0, 4], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = interpolate(frame, [0, 4], [1.04, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          color: "white",
          fontSize: 42,
          fontWeight: 700,
          fontFamily: "Arial, sans-serif",
          letterSpacing,
          whiteSpace: "nowrap",
        }}
      >
        I'm Prince
      </div>
    </div>
  );
};
