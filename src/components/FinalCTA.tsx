import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const FinalCTA = () => {
  const frame = useCurrentFrame();

  const textOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const buttonProgress = interpolate(frame, [20, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const curveProgress = interpolate(frame, [50, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const buttonY = interpolate(buttonProgress, [0, 1], [18, 0]);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background:
          "radial-gradient(circle at 50% 45%, #fffaff 0%, #f2eaff 42%, #d8c8fa 100%)",
      }}
    >
      {/* Soft purple atmosphere */}
      <div
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          left: -80,
          top: -100,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(173,108,255,0.25), transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      {/* Soft green/white light */}
      <div
        style={{
          position: "absolute",
          width: 220,
          height: 220,
          left: "28%",
          top: "5%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(220,255,230,0.45), transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      {/* CTA text */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 168,
          textAlign: "center",
          color: "#151018",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 14,
          fontWeight: 600,
          opacity: textOpacity,
        }}
      >
        Let's collaborate and create something amazing
      </div>

      {/* Button */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 210,
          transform: `translate(-50%, ${buttonY}px)`,
          width: 92,
          height: 32,
          borderRadius: 6,
          background: "#168be8",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 9,
          fontWeight: 600,
          opacity: buttonProgress,
          boxShadow: "0 5px 14px rgba(22,139,232,0.25)",
        }}
      >
        Get in touch
      </div>

      {/* Final purple curved shape */}
      <div
        style={{
          position: "absolute",
          width: 520,
          height: 520,
          right: -260 + curveProgress * 100,
          bottom: -350,
          borderRadius: "50%",
          background:
            "linear-gradient(135deg, rgba(122,50,230,0.88), rgba(83,20,180,0.75))",
          transform: "rotate(-18deg)",
          opacity: curveProgress,
        }}
      />

      {/* Second curve layer */}
      <div
        style={{
          position: "absolute",
          width: 390,
          height: 390,
          right: -240 + curveProgress * 80,
          bottom: -310,
          borderRadius: "50%",
          border: "2px solid rgba(255,255,255,0.5)",
          opacity: curveProgress * 0.8,
        }}
      />
    </AbsoluteFill>
  );
};
