import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const IkigaiCard = () => {
  const frame = useCurrentFrame();

  // Card enters gently from below.
  const y = interpolate(frame, [0, 10], [35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = interpolate(frame, [0, 10], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rotate = interpolate(frame, [0, 10], [1.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(frame, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",

          width: 500,
          height: 280,

          opacity,

          borderRadius: 14,

          background: "linear-gradient(135deg, #f3f1e8 0%, #e8e6dc 100%)",

          boxShadow: "0 24px 55px rgba(0,0,0,0.38)",

          overflow: "hidden",

          transform:
            `translate(-50%, -50%) ` +
            `translateY(${y}px) ` +
            `rotate(${rotate}deg) ` +
            `scale(${scale})`,
        }}
      >
        {/* Paper texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.13,
            backgroundImage:
              "radial-gradient(circle, rgba(60,55,45,0.28) 0.5px, transparent 0.9px)",
            backgroundSize: "6px 6px",
            mixBlendMode: "multiply",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(110deg, rgba(255,255,255,0.22), transparent 45%, rgba(80,70,50,0.035))",
          }}
        />

        {/* Ikigai */}
        <div
          style={{
            position: "absolute",
            inset: 0,

            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            color: "#171717",

            fontFamily: "Georgia, 'Times New Roman', serif",

            fontSize: 78,

            fontWeight: 400,

            letterSpacing: -3,
          }}
        >
          ikigai
        </div>
      </div>
    </AbsoluteFill>
  );
};
