import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export const JapaneseShowcase = () => {
  const frame = useCurrentFrame();

  /*
   * TOTAL SCENE
   * 220–289 = 70 frames
   *
   * 0–12    Japanese card establishes
   * 8–24    Japanese typography / artwork reveal
   * 18–34   Japanese card moves left
   * 22–40   Nigeria card enters from right
   * 34–52   Nigeria card content appears
   * 45–62   project/text details settle
   * 62–70   final hold
   */

  // -----------------------------------------
  // JAPANESE CARD
  // -----------------------------------------

  // -----------------------------------------
  // JAPANESE CARD TRANSITION
  // -----------------------------------------

  // Keep the card completely stable at the beginning.
  // It should feel like the Ikigai card continues
  // into this scene rather than being replaced.

  const japanMove = interpolate(frame, [22, 34], [0, -245], clamp);

  const japanRotate = interpolate(frame, [22, 34], [0, -5], clamp);

  const japanScale = interpolate(frame, [22, 34], [1, 0.94], clamp);

  // IMPORTANT:
  // Do not fade the card itself at the beginning.
  // It is already present from the previous scene.

  const japanOpacity = 1;

  // "a japanese concept" reveal
  const japanTextProgress = interpolate(frame, [8, 22], [0, 1], clamp);

  const japanTextWidth = japanTextProgress * 100;

  // Artwork comes in slightly after
  // the typography starts.

  const artworkProgress = interpolate(frame, [13, 27], [0, 1], clamp);

  // -----------------------------------------
  // NIGERIA / RIGHT CARD
  // -----------------------------------------

  const rightProgress = interpolate(frame, [22, 40], [0, 1], clamp);

  const rightX = interpolate(rightProgress, [0, 0.7, 1], [270, 20, 0]);

  const rightRotate = interpolate(rightProgress, [0, 0.7, 1], [8, 2, 0]);

  const rightScale = interpolate(rightProgress, [0, 1], [0.94, 1]);

  const rightOpacity = interpolate(frame, [22, 27], [0, 1], clamp);

  // -----------------------------------------
  // "BASED IN NIGERIA"
  // -----------------------------------------

  const locationOpacity = interpolate(frame, [25, 31], [0, 1], clamp);

  const locationY = interpolate(frame, [25, 34], [12, 0], clamp);

  // -----------------------------------------
  // RIGHT CARD TITLE
  // -----------------------------------------

  const titleOpacity = interpolate(frame, [34, 40], [0, 1], clamp);

  const titleY = interpolate(frame, [34, 42], [18, 0], clamp);

  // -----------------------------------------
  // SMALL CONTENT ROWS
  // -----------------------------------------

  const rows = [
    "Turning raw footage into real emotion.",
    "Bringing stories to life.",
    "Your visuals, refined to perfection.",
    "Where raw footage becomes real magic.",
  ];

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* =================================================
          JAPANESE CARD
          ================================================= */}

      <div
        style={{
          position: "absolute",

          left: "50%",
          top: "52%",

          width: 430,
          height: 285,

          opacity: japanOpacity,

          transform:
            `translate(-50%, -50%) ` +
            `translateX(${japanMove}px) ` +
            `rotate(${japanRotate}deg) ` +
            `scale(${japanScale})`,

          transformOrigin: "center center",

          borderRadius: 14,

          background: "linear-gradient(135deg, #f4f1e8 0%, #e7e4da 100%)",

          boxShadow: "0 28px 65px rgba(0,0,0,0.42)",

          overflow: "hidden",

          zIndex: 3,
        }}
      >
        {/* subtle paper texture */}

        <div
          style={{
            position: "absolute",
            inset: 0,

            opacity: 0.16,

            backgroundImage:
              "radial-gradient(circle, rgba(50,45,35,0.32) 0.6px, transparent 0.9px)",

            backgroundSize: "7px 7px",

            mixBlendMode: "multiply",
          }}
        />

        {/* soft paper lighting */}

        <div
          style={{
            position: "absolute",
            inset: 0,

            background:
              "linear-gradient(115deg, rgba(255,255,255,0.28), transparent 45%, rgba(70,60,40,0.05))",
          }}
        />

        {/* Japanese text */}

        <div
          style={{
            position: "absolute",

            left: 42,
            top: 73,

            width: `${japanTextWidth}%`,

            overflow: "hidden",
            whiteSpace: "nowrap",

            fontFamily: "Georgia, 'Times New Roman', serif",

            fontSize: 27,

            color: "#242424",

            letterSpacing: -0.5,

            opacity: interpolate(frame, [8, 13], [0, 1], clamp),

            transform: `translateY(${interpolate(
              frame,
              [8, 18],
              [7, 0],
              clamp,
            )}px)`,
          }}
        >
          a japanese concept
        </div>

        {/* =================================================
            RECREATED JAPANESE ARTWORK
            ================================================= */}

        <svg
          width="210"
          height="190"
          viewBox="0 0 210 190"
          style={{
            position: "absolute",

            left: 105,
            top: 80,

            opacity: artworkProgress,

            transform:
              `translateY(${(1 - artworkProgress) * 18}px) ` +
              `scale(${0.96 + artworkProgress * 0.04})`,
          }}
        >
          {/* branch */}

          <path
            d="M18 160 C55 125 83 103 111 75 C132 54 151 35 188 20"
            fill="none"
            stroke="#191919"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <path
            d="M61 120 C47 92 42 68 45 38"
            fill="none"
            stroke="#191919"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <path
            d="M94 91 C112 73 126 58 133 37"
            fill="none"
            stroke="#191919"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* leaves / petals */}

          <ellipse
            cx="45"
            cy="39"
            rx="7"
            ry="18"
            fill="#191919"
            transform="rotate(-28 45 39)"
          />

          <ellipse
            cx="58"
            cy="62"
            rx="6"
            ry="15"
            fill="#191919"
            transform="rotate(28 58 62)"
          />

          <ellipse
            cx="82"
            cy="100"
            rx="7"
            ry="17"
            fill="#191919"
            transform="rotate(-48 82 100)"
          />

          <ellipse
            cx="111"
            cy="75"
            rx="6"
            ry="15"
            fill="#191919"
            transform="rotate(40 111 75)"
          />

          <ellipse
            cx="133"
            cy="38"
            rx="6"
            ry="16"
            fill="#191919"
            transform="rotate(-30 133 38)"
          />

          <ellipse
            cx="153"
            cy="52"
            rx="6"
            ry="15"
            fill="#191919"
            transform="rotate(38 153 52)"
          />

          <ellipse
            cx="174"
            cy="29"
            rx="6"
            ry="16"
            fill="#191919"
            transform="rotate(-45 174 29)"
          />

          {/* small red accent */}

          <circle cx="172" cy="67" r="7" fill="#9b2d24" />
        </svg>

        {/* small editorial label */}

        <div
          style={{
            position: "absolute",

            bottom: 13,
            left: 16,

            fontSize: 8,

            color: "#333",

            letterSpacing: 0.7,
          }}
        >
          EDITED
        </div>

        {/* card edge highlight */}

        <div
          style={{
            position: "absolute",

            top: 0,
            bottom: 0,
            left: 0,

            width: 55,

            background:
              "linear-gradient(90deg, rgba(255,255,255,0.3), transparent)",

            opacity: artworkProgress * 0.7,
          }}
        />
      </div>

      {/* =================================================
          BASED IN NIGERIA
          ================================================= */}

      <div
        style={{
          position: "absolute",

          top: 42,
          left: 0,

          width: "100%",

          textAlign: "center",

          opacity: locationOpacity,

          transform: `translateY(${locationY}px)`,

          color: "white",

          fontSize: 15,

          fontWeight: 600,

          letterSpacing: 0.2,

          zIndex: 10,
        }}
      >
        Based in Nigeria 🇳🇬
      </div>

      {/* =================================================
          RIGHT PROJECT / STORY CARD
          ================================================= */}

      <div
        style={{
          position: "absolute",

          left: "50%",
          top: "53%",

          width: 315,
          height: 230,

          opacity: rightOpacity,

          transform:
            `translate(${rightX}px, -50%) ` +
            `rotate(${rightRotate}deg) ` +
            `scale(${rightScale})`,

          transformOrigin: "center center",

          borderRadius: 15,

          background: "linear-gradient(145deg, #f8f5ff 0%, #e8dcfb 100%)",

          boxShadow: "0 28px 65px rgba(0,0,0,0.42)",

          padding: "28px 24px",

          boxSizing: "border-box",

          overflow: "hidden",

          zIndex: 6,
        }}
      >
        {/* subtle card glow */}

        <div
          style={{
            position: "absolute",

            width: 170,
            height: 170,

            right: -80,
            top: -80,

            borderRadius: "50%",

            background: "rgba(170,100,255,0.18)",

            filter: "blur(25px)",
          }}
        />

        {/* title */}

        <div
          style={{
            position: "relative",

            opacity: titleOpacity,

            transform: `translateY(${titleY}px)`,

            fontSize: 24,

            fontWeight: 700,

            color: "#37165f",

            marginBottom: 17,

            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{
              color: "#7440a8",
            }}
          >
            ✦
          </span>{" "}
          Your Visual Storyteller
        </div>

        {/* content rows */}

        {rows.map((text, index) => {
          const start = 40 + index * 4;

          const rowProgress = interpolate(
            frame,
            [start, start + 7],
            [0, 1],
            clamp,
          );

          const rowX = interpolate(rowProgress, [0, 1], [35, 0]);

          return (
            <div
              key={text}
              style={{
                position: "relative",

                height: 28,

                marginBottom: 8,

                borderRadius: 15,

                background: "rgba(255,255,255,0.76)",

                border: "1px solid rgba(120,75,180,0.18)",

                display: "flex",

                alignItems: "center",

                padding: "0 12px",

                boxSizing: "border-box",

                fontSize: 9.5,

                color: "#29222f",

                opacity: rowProgress,

                transform: `translateX(${rowX}px)`,
              }}
            >
              <span
                style={{
                  color: "#7040a5",

                  marginRight: 7,

                  fontSize: 10,
                }}
              >
                ✦
              </span>

              {text}
            </div>
          );
        })}

        {/* tiny bottom label */}

        <div
          style={{
            position: "absolute",

            bottom: 9,
            right: 13,

            fontSize: 7,

            color: "#6d5a7e",

            letterSpacing: 0.8,
          }}
        >
          VISUAL STORYTELLING
        </div>
      </div>

      {/* =================================================
          SUBTLE MOVING LIGHT
          ================================================= */}

      <div
        style={{
          position: "absolute",

          top: "-20%",
          left: `${-300 + frame * 18}px`,

          width: 180,
          height: "140%",

          transform: "rotate(18deg)",

          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.055), transparent)",

          filter: "blur(18px)",

          pointerEvents: "none",

          zIndex: 20,
        }}
      />
    </AbsoluteFill>
  );
};
