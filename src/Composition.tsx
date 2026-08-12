import { CalculateMetadataFunction, Composition } from "remotion";
import { Template } from "./template";

type Props = {};

const calculateMetadata: CalculateMetadataFunction<Props> = () => {
  return {};
};

export const MyComposition = () => {
  return (
    <Composition
      id="MyComp"
      component={Template}
      durationInFrames={649}
      fps={30}
      width={736}
      height={414}
      calculateMetadata={calculateMetadata}
    />
  );
};
