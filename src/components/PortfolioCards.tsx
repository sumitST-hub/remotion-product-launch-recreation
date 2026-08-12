import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  staticFile,
} from "remotion";

type Page = {
  image: string;
  zIndex: number;
};

const pages: Page[] = [
  { image: staticFile("/Project/project1.png"), zIndex: 1 },
  { image: staticFile("/Project/project2.png"), zIndex: 2 },
  { image: staticFile("/Project/project3.png"), zIndex: 3 },
  { image: staticFile("/Project/project6.png"), zIndex: 4 },
  { image: staticFile("/Project/project4.png"), zIndex: 5 },
  { image: staticFile("/Project/project5.png"), zIndex: 6 },
];

const PageCard = ({
  page,
  index,
  frame,
}: {
  page: Page;
  index: number;
  frame: number;
}) => {
  const start = index * 5;

  const progress = interpolate(frame, [start, start + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Upward 3D page flip
  const rotateX = interpolate(progress, [0, 0.25, 0.75, 1], [-88, -65, -18, 0]);

  // Page starts below and rises into position
  const translateY = interpolate(progress, [0, 0.35, 1], [110, 25, 0]);

  const scale = interpolate(progress, [0, 1], [0.9, 1]);

  const opacity = interpolate(progress, [0, 0.15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",

        width: 500,
        height: 280,

        opacity,

        zIndex: page.zIndex,

        borderRadius: 16,

        boxShadow: "0 24px 60px rgba(0,0,0,0.38)",

        overflow: "hidden",

        backfaceVisibility: "hidden",

        transformStyle: "preserve-3d",

        transformOrigin: "center bottom",

        transform:
          "translate(-50%, -50%) " +
          "translateY(" +
          translateY +
          "px) " +
          "rotateX(" +
          rotateX +
          "deg) " +
          "scale(" +
          scale +
          ")",
      }}
    >
      <img
        src={page.image}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
        }}
      />

      {/* Page highlight */}
      <div
        style={{
          position: "absolute",

          top: 0,
          bottom: 0,
          left: 0,

          width: 70,

          background:
            "linear-gradient(90deg, rgba(255,255,255,0.28), transparent)",

          opacity: interpolate(progress, [0, 0.5, 1], [0.8, 0.3, 0]),
        }}
      />
    </div>
  );
};

export const PortfolioCards = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,

          perspective: 1200,

          transformStyle: "preserve-3d",
        }}
      >
        {pages.map((page, index) => (
          <PageCard key={index} page={page} index={index} frame={frame} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
