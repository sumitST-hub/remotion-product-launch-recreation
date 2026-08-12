import { Audio, Sequence, staticFile } from "remotion";

import { Intro } from "./components/Intro";
import { Introduction } from "./components/Introduction";
import { VideoEditor } from "./components/VideoEditor";
import { MotionDesigner } from "./components/MotionDesigner";
import { PortfolioCards } from "./components/PortfolioCards";
import { IkigaiCard } from "./components/IkigaiCard";
import { JapaneseShowcase } from "./components/JapaneseShowcase";
import { TextScene } from "./components/TextScene";
import { ClientCount } from "./components/ClientCount";
import { FutureOfWork } from "./components/FutureOfWork";
import { FinalCTA } from "./components/FinalCTA";

import { IntroBackground } from "./components/IntroBackground";
import { DarkBackground } from "./components/DarkBackground";
import { ProjectTextBackground } from "./components/ProjectTextBackground";

export const Template = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        background:
          "linear-gradient(120deg, #a83cff 0%, #6b20d9 45%, #351080 100%)",
      }}
    >
      <Audio src={staticFile("/audio.mp3")} />
      {/* 0–79 */}
      <Sequence from={0} durationInFrames={80}>
        <IntroBackground />
      </Sequence>

      {/* 0–49 */}
      <Sequence from={0} durationInFrames={50}>
        <Intro />
      </Sequence>

      {/* 50–79 */}
      <Sequence from={50} durationInFrames={30}>
        <Introduction />
      </Sequence>

      {/* 96–233 — existing dark section */}
      <Sequence from={81} durationInFrames={138}>
        <DarkBackground />
      </Sequence>

      {/* 80–119 */}
      <Sequence from={80} durationInFrames={40}>
        <VideoEditor />
      </Sequence>

      {/* 120–161 */}
      <Sequence from={120} durationInFrames={42}>
        <MotionDesigner />
      </Sequence>

      {/* 162–199 */}
      <Sequence from={162} durationInFrames={38}>
        <PortfolioCards />
      </Sequence>

      {/* 198–217 */}
      <Sequence from={198} durationInFrames={20}>
        <IkigaiCard />
      </Sequence>

      {/* 220–289 */}
      <Sequence from={220} durationInFrames={70}>
        <JapaneseShowcase />
      </Sequence>

      {/* 290–334 */}
      <Sequence from={290} durationInFrames={45}>
        <ProjectTextBackground />
        <TextScene text="I'm looking to work on your projects." />
      </Sequence>

      {/* 335–397 */}
      <Sequence from={335} durationInFrames={63}>
        <ClientCount />
      </Sequence>

      {/* 398–425 */}
      <Sequence from={398} durationInFrames={28}>
        <DarkBackground />
        <TextScene text="Proficient with" fontSize={35} />
      </Sequence>

      {/* 426–447 */}
      <Sequence from={426} durationInFrames={22}>
        <DarkBackground />
        <TextScene text="5" fontSize={72} />
      </Sequence>

      {/* 448–472 */}
      <Sequence from={448} durationInFrames={25}>
        <DarkBackground />
        <TextScene text="Editing" fontSize={82} />
      </Sequence>

      {/* 473–505 */}
      <Sequence from={473} durationInFrames={33}>
        <DarkBackground />
        <TextScene text="Softwares" fontSize={55} />
      </Sequence>

      {/* 506–570 */}
      <Sequence from={506} durationInFrames={65}>
        <FutureOfWork />
      </Sequence>

      {/* 571–639 */}
      <Sequence from={571} durationInFrames={69}>
        <FinalCTA />
      </Sequence>
    </div>
  );
};
