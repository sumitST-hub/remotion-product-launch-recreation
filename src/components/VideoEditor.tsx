import { interpolate, useCurrentFrame } from "remotion";

export const VideoEditor = () => {
  const frame = useCurrentFrame();

  const text = "A video editor";

  const charactersToShow = Math.min(
    text.length,
    Math.floor(
      interpolate(frame, [0, 9], [1, text.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );

  const visibleText = text.slice(0, charactersToShow);

  const cardX = interpolate(frame, [0, 10], [-620, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = interpolate(frame, [0, 10], [0.96, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cursorVisible =
    frame < 10 ? true : Math.floor((frame - 10) / 4) % 2 === 0;

  const lightX = interpolate(frame, [0, 30], [-120, 620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 570,
          height: 84,

          transform: `
            translate(calc(-50% + ${cardX}px), -50%)
            scale(${scale})
          `,

          border: "1px solid rgba(255,255,255,0.55)",
          borderRadius: 6,

          background: "rgba(10,0,20,0.18)",

          boxShadow:
            "0 0 0 1px rgba(255,255,255,0.04), 0 12px 40px rgba(0,0,0,0.25)",

          overflow: "hidden",
        }}
      >
        {/* Moving light/glint */}
        <div
          style={{
            position: "absolute",
            top: -30,
            bottom: -30,
            left: lightX,
            width: 45,

            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)",

            filter: "blur(7px)",
            transform: "skewX(-15deg)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            left: 24,
            top: "50%",
            transform: "translateY(-50%)",

            color: "white",
            fontSize: 36,
            fontWeight: 700,
            fontFamily: "Arial, sans-serif",
            whiteSpace: "nowrap",
          }}
        >
          {visibleText}

          {cursorVisible && (
            <span
              style={{
                display: "inline-block",
                width: 4,
                height: 38,
                marginLeft: 5,
                verticalAlign: "middle",
                background: "#dfff00",
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
