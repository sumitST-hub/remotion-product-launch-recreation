import { interpolate, useCurrentFrame } from "remotion";

export const IntroBackground = () => {
  const frame = useCurrentFrame();

  const glowX = interpolate(frame, [0, 80], [30, 170], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const glowY = interpolate(frame, [0, 80], [330, 280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background:
          "linear-gradient(120deg, #b83cff 0%, #8d25ed 45%, #4214e6 100%)",
      }}
    >
      {/* Dark purple blurred area */}
      <div
        style={{
          position: "absolute",
          width: 260,
          height: 220,
          left: 40,
          top: 30,
          borderRadius: "50%",
          background: "rgba(92, 0, 220, 0.55)",
          filter: "blur(70px)",
        }}
      />

      {/* Moving white glow */}
      <div
        style={{
          position: "absolute",
          width: 170,
          height: 170,
          left: glowX,
          top: glowY,
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.9)",
          filter: "blur(45px)",
        }}
      />

      {/* Lower purple glow */}
      <div
        style={{
          position: "absolute",
          width: 380,
          height: 220,
          left: 120,
          bottom: -70,
          borderRadius: "50%",
          background: "rgba(200, 110, 255, 0.35)",
          filter: "blur(70px)",
        }}
      />

      {/* Vertical light line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "63.5%",
          width: 1,
          background: "rgba(255, 255, 255, 0.12)",
        }}
      />

      {/* Horizontal light line */}
      <div
        style={{
          position: "absolute",
          left: "20%",
          right: "20%",
          top: "44%",
          height: 1,
          background: "rgba(255, 255, 255, 0.13)",
        }}
      />
    </div>
  );
};
