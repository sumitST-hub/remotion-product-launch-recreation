import { interpolate, spring, useCurrentFrame } from "remotion";

export const Intro = () => {
  const frame = useCurrentFrame();

  const scale = spring({
    frame,
    fps: 30,
    config: {
      damping: 12,
      stiffness: 180,
    },
  });

  const glowX = interpolate(frame, [0, 49], [30, 180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const glowY = interpolate(frame, [0, 49], [330, 250], {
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
      {/* Purple blurred light */}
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

      {/* Purple panel behind Hiiii */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 168,
          height: 46,
          transform: "translate(-50%, -50%)",
          background: "rgba(104, 20, 210, 0.65)",
          boxShadow: "0 0 25px rgba(80, 0, 180, 0.2)",
        }}
      />

      {/* Hiiiiiiiiiiii */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) scale(${scale})`,
          color: "white",
          fontSize: 32,
          fontWeight: 700,
          fontFamily: "Arial, sans-serif",
          whiteSpace: "nowrap",
        }}
      >
        Hiiiiiiiiiiii
      </div>
    </div>
  );
};
