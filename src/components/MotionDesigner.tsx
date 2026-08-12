import { useCurrentFrame } from "remotion";

export const MotionDesigner = () => {
  const frame = useCurrentFrame();

  let text = "";

  if (frame < 8) {
    text = "A";
  } else if (frame < 16) {
    text = "A motion";
  } else {
    text = "A motion designer";
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          color: "white",
          fontSize: 30,
          fontWeight: 700,
          fontFamily: "Arial, sans-serif",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </div>
  );
};
