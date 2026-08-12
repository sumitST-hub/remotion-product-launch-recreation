import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const words = [
  { text: "Future of work?", color: "#ff1018" },
  { text: " You're in.", color: "#d957ff" },
];

export const FutureOfWork = () => {
  const frame = useCurrentFrame();

  // ---------------------------------------------------------
  // REFERENCE: frames 506–570 = 65 frames
  // ---------------------------------------------------------

  // Tunnel slowly expands during the scene.
  const tunnelScale = interpolate(
    frame,
    [0, 12, 35, 55, 64],
    [0.72, 0.88, 1, 1.06, 1.16],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const tunnelOpacity = interpolate(frame, [0, 4, 58, 64], [0, 1, 1, 0.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Text entrance.
  const firstProgress = interpolate(frame, [2, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "You're in." comes shortly after.
  const secondProgress = interpolate(frame, [12, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Reference has the sentence gradually moving toward the
  // right side during the ending.
  const exitX = interpolate(frame, [50, 64], [0, 125], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitOpacity = interpolate(frame, [55, 64], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background: "#090909",
      }}
    >
      {/* -------------------------------------------------- */}
      {/* BLURRED TUNNEL BACKGROUND                          */}
      {/* -------------------------------------------------- */}

      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: tunnelOpacity,
          transform: `scale(${tunnelScale})`,
          filter: "blur(7px)",
        }}
      >
        {/* Outer glow */}
        <div
          style={{
            position: "absolute",
            width: 850,
            height: 470,
            borderRadius: 150,
            border: "32px solid rgba(190,190,190,0.22)",
            boxShadow:
              "0 0 70px rgba(255,255,255,0.10), inset 0 0 70px rgba(255,255,255,0.08)",
          }}
        />

        {/* Second tunnel */}
        <div
          style={{
            position: "absolute",
            width: 680,
            height: 370,
            borderRadius: 125,
            border: "28px solid rgba(165,165,165,0.28)",
            boxShadow:
              "0 0 55px rgba(255,255,255,0.12), inset 0 0 55px rgba(255,255,255,0.08)",
          }}
        />

        {/* Third tunnel */}
        <div
          style={{
            position: "absolute",
            width: 510,
            height: 275,
            borderRadius: 100,
            border: "25px solid rgba(190,190,190,0.34)",
            boxShadow:
              "0 0 45px rgba(255,255,255,0.14), inset 0 0 45px rgba(255,255,255,0.10)",
          }}
        />

        {/* Inner tunnel */}
        <div
          style={{
            position: "absolute",
            width: 340,
            height: 180,
            borderRadius: 75,
            border: "22px solid rgba(210,210,210,0.40)",
            boxShadow:
              "0 0 40px rgba(255,255,255,0.17), inset 0 0 35px rgba(255,255,255,0.14)",
          }}
        />

        {/* Core */}
        <div
          style={{
            position: "absolute",
            width: 165,
            height: 85,
            borderRadius: 40,
            background: "rgba(0,0,0,0.88)",
            boxShadow:
              "0 0 35px rgba(255,255,255,0.08), inset 0 0 25px rgba(255,255,255,0.08)",
          }}
        />
      </AbsoluteFill>

      {/* -------------------------------------------------- */}
      {/* TEXT                                               */}
      {/* -------------------------------------------------- */}

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(calc(-50% + ${exitX}px), -50%)`,
          opacity: exitOpacity,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          whiteSpace: "nowrap",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 24,
          fontWeight: 600,
          letterSpacing: -0.5,
        }}
      >
        <span
          style={{
            color: words[0].color,
            opacity: firstProgress,
          }}
        >
          {words[0].text}
        </span>

        <span
          style={{
            color: words[1].color,
            opacity: secondProgress,
          }}
        >
          {words[1].text}
        </span>
      </div>
    </AbsoluteFill>
  );
};
