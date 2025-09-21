import { Composition } from "remotion";
import { HelloWorld, myCompSchema } from "./HelloWorld";
import { Logo, myCompSchema2 } from "./HelloWorld/Logo";
import { ProductSpecs } from "./ProductSpecs";
import { ChalatechStory } from "./ChalatechStory";
import { ChalatechFBPost } from "./ChalatechFBPost";
import { BusinessCardFront } from "./BusinessCardFront";
import { BusinessCardBack } from "./BusinessCardBack";
import { TikTokStory } from "./TikTokStoryVideo";
import { CatedralChalatStory } from "./CatedralChalatStory";
import { CatedralExtendedStory } from "./CatedralExtendedStory";
import { CatedralImageDescriptions } from "./CatedralImageDescriptions";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Mount any React component to make it show up in the sidebar and work on it individually! */}
      {/* Professional Product Specs Animation */}
      {/* Chalatech Instagram Story */}
      <Composition
        id="ChalatechStory"
        component={ChalatechStory}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
      />
      {/* Chalatech Facebook Post */}
      <Composition
        id="ChalatechFBPost"
        component={ChalatechFBPost}
        durationInFrames={1}
        fps={30}
        width={900}
        height={1200}
      />
      {/* Business Card Front - 9cm x 5cm (1063x590 pixels at 300 DPI) */}
      <Composition
        id="BusinessCardFront"
        component={BusinessCardFront}
        durationInFrames={1}
        fps={30}
        width={1063}
        height={590}
      />
      {/* Business Card Back - 9cm x 5cm (1063x590 pixels at 300 DPI) */}
      <Composition
        id="BusinessCardBack"
        component={BusinessCardBack}
        durationInFrames={1}
        fps={30}
        width={1063}
        height={590}
      />
      {/* TikTok Story Video - Vertical format for TikTok */}

      {/* Catedral de Chalatenango Story - 20 second TikTok */}
      {/* Catedral Extended - Uses all images */}
      {/* Catedral Image Descriptions - Detailed narration of each image */}
      <Composition
        id="CatedralImageDescriptions"
        component={CatedralImageDescriptions}
        durationInFrames={Math.ceil(46.2 * 30)} // 46.2 seconds at 30fps
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
