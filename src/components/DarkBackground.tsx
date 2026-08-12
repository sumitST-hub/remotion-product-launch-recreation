export const DarkBackground = () => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background:
          "radial-gradient(circle at 28% 25%, rgba(125,0,255,0.65), transparent 35%), linear-gradient(120deg, #08000f, #21004d 55%, #07000d)",
      }}
    >
      {/* Soft purple glow */}
      <div
        style={{
          position: "absolute",
          width: 320,
          height: 320,
          left: -80,
          top: -100,
          borderRadius: "50%",
          background: "rgba(120, 0, 255, 0.22)",
          filter: "blur(80px)",
        }}
      />

      {/* Subtle lower glow */}
      <div
        style={{
          position: "absolute",
          width: 420,
          height: 220,
          right: -100,
          bottom: -120,
          borderRadius: "50%",
          background: "rgba(80, 0, 180, 0.25)",
          filter: "blur(80px)",
        }}
      />
    </div>
  );
};
