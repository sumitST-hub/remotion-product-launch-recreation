import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const ProjectTextBackground = () => {
  const frame = useCurrentFrame();

  const drift = interpolate(frame, [0, 45], [0, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background:
          "radial-gradient(circle at 50% 52%, #fffaff 0%, #f3e9ff 38%, #d8bfff 68%, #7b18ed 100%)",
      }}
    >
      {/* Central white bloom */}
      <div
        style={{
          position: "absolute",
          width: 560,
          height: 560,
          left: `calc(50% + ${drift}px)`,
          top: "52%",
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(255,250,255,0.8) 35%, rgba(255,255,255,0) 72%)",
          filter: "blur(18px)",
        }}
      />

      {/* Purple upper-left glow */}
      <div
        style={{
          position: "absolute",
          width: 260,
          height: 260,
          left: -80,
          top: -70,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(126,20,242,0.85), transparent 70%)",
          filter: "blur(25px)",
        }}
      />

      {/* Purple upper-right glow */}
      <div
        style={{
          position: "absolute",
          width: 240,
          height: 240,
          right: -60,
          top: -60,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(102,15,235,0.8), transparent 70%)",
          filter: "blur(25px)",
        }}
      />

      {/* Purple bottom-right glow */}
      <div
        style={{
          position: "absolute",
          width: 280,
          height: 280,
          right: -80,
          bottom: -100,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(92,5,220,0.85), transparent 70%)",
          filter: "blur(30px)",
        }}
      />
    </AbsoluteFill>
  );
};
