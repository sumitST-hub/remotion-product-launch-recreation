import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const ClientCount = () => {
  const frame = useCurrentFrame();

  // Local frame: 0–62
  const backgroundProgress = interpolate(frame, [20, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const darkOpacity = 1 - backgroundProgress;

  const brightOpacity = backgroundProgress;

  const countProgress = interpolate(frame, [25, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const count = Math.round(100 * countProgress);

  const countText = count < 69 ? "69+" : `${count}+`;

  const headingColor = backgroundProgress < 0.5 ? "white" : "#171018";

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
      }}
    >
      {/* DARK START */}
      <AbsoluteFill
        style={{
          opacity: darkOpacity,
          background:
            "radial-gradient(circle at 30% 20%, #7119d9 0%, #25003c 38%, #030004 82%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 280,
            height: 280,
            left: -70,
            top: -90,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(130,25,245,0.7), transparent 70%)",
            filter: "blur(30px)",
          }}
        />
      </AbsoluteFill>

      {/* BRIGHT COUNT BACKGROUND */}
      <AbsoluteFill
        style={{
          opacity: brightOpacity,
          background:
            "radial-gradient(circle at 50% 50%, #fff2ff 0%, #f4cfff 35%, #9e27ff 68%, #5510d9 100%)",
        }}
      >
        {/* Purple left glow */}
        <div
          style={{
            position: "absolute",
            width: 350,
            height: 350,
            left: -120,
            top: 40,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(99,0,255,0.95), transparent 70%)",
            filter: "blur(35px)",
          }}
        />

        {/* Orange/red right glow */}
        <div
          style={{
            position: "absolute",
            width: 360,
            height: 360,
            right: -80,
            top: 40,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,55,20,0.95), transparent 68%)",
            filter: "blur(35px)",
          }}
        />

        {/* White center */}
        <div
          style={{
            position: "absolute",
            width: 400,
            height: 280,
            left: "50%",
            top: "55%",
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.9), transparent 70%)",
            filter: "blur(25px)",
          }}
        />
      </AbsoluteFill>

      {/* Heading */}
      <div
        style={{
          position: "absolute",
          top: 112,
          left: 0,
          width: "100%",
          textAlign: "center",
          color: headingColor,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 12,
          fontWeight: 500,
        }}
      >
        I've worked with over
      </div>

      {/* Number */}
      <div
        style={{
          position: "absolute",
          top: 142,
          left: 0,
          width: "100%",
          textAlign: "center",
          color: "#111111",
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 68,
          fontWeight: 400,
          lineHeight: 1,
          opacity: brightOpacity,
        }}
      >
        {countText}
      </div>

      {/* Clients */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: 0,
          width: "100%",
          textAlign: "center",
          color: "#111111",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 24,
          fontWeight: 700,
          opacity: brightOpacity,
        }}
      >
        Clients
      </div>
    </AbsoluteFill>
  );
};
