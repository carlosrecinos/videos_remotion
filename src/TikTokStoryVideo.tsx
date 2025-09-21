import React from 'react';
import {
  Composition,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  Audio,
  Img,
  staticFile,
  interpolate,
  spring,
} from 'remotion';

// Story data structure
export interface StorySegment {
  text: string;
  image: string;
  startTime: number;
  duration: number;
  words: Array<{
    word: string;
    start: number;
    end: number;
  }>;
}

export interface TikTokStoryProps {
  story: {
    title: string;
    segments: StorySegment[];
    audioFile?: string;  // Made optional
    backgroundMusic?: string;  // Already optional
  };
}

// Subtitle component with word-by-word highlighting
const Subtitles: React.FC<{
  segment: StorySegment;
  currentTime: number;
}> = ({ segment, currentTime }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 100,
        left: 20,
        right: 20,
        textAlign: 'center',
        zIndex: 10,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: '15px 25px',
          borderRadius: 12,
          backdropFilter: 'blur(10px)',
        }}
      >
        {segment.words.map((word, i) => {
          const isActive = time >= word.start && time <= word.end;
          const opacity = spring({
            frame: frame - word.start * fps,
            fps,
            config: { damping: 100 },
          });

          return (
            <span
              key={i}
              style={{
                fontSize: 32,
                fontWeight: 'bold',
                color: isActive ? '#FFE500' : '#FFFFFF',
                textShadow: isActive
                  ? '0 0 20px rgba(255, 229, 0, 0.8)'
                  : '2px 2px 4px rgba(0,0,0,0.8)',
                margin: '0 4px',
                opacity: time >= word.start ? opacity : 0,
                transition: 'color 0.2s',
                fontFamily: 'Inter, system-ui',
              }}
            >
              {word.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// Image with Ken Burns effect
const StoryImage: React.FC<{
  src: string;
  duration: number;
}> = ({ src, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = interpolate(
    frame,
    [0, duration * fps],
    [1, 1.2],
    { extrapolateRight: 'clamp' }
  );

  const translateX = interpolate(
    frame,
    [0, duration * fps],
    [0, -50],
    { extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      <Img
        src={staticFile(`images/stories/${src}`)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translateX(${translateX}px)`,
        }}
      />
      {/* Dark overlay for better text visibility */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.5))',
        }}
      />
    </div>
  );
};

// Main TikTok Story Component
export const TikTokStory: React.FC<TikTokStoryProps> = ({ story }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const currentTime = frame / fps;

  return (
    <div style={{ flex: 1, backgroundColor: '#000' }}>
      {/* Background Music (lower volume) - only if provided */}
      {story.backgroundMusic && (
        <Audio
          src={staticFile(story.backgroundMusic)}
          volume={0.2}
          loop
        />
      )}

      {/* Narration Audio - only if provided */}
      {story.audioFile && (
        <Audio src={staticFile(story.audioFile)} volume={1} />
      )}

      {/* Story Segments */}
      {story.segments.map((segment, index) => (
        <Sequence
          key={index}
          from={segment.startTime * fps}
          durationInFrames={segment.duration * fps}
        >
          <StoryImage
            src={segment.image}
            duration={segment.duration}
          />
          <Subtitles
            segment={segment}
            currentTime={currentTime - segment.startTime}
          />
        </Sequence>
      ))}

      {/* TikTok-style UI Elements */}
      <div
        style={{
          position: 'absolute',
          top: 50,
          left: 20,
          color: 'white',
          fontSize: 20,
          fontWeight: 'bold',
          textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
        }}
      >
        {story.title}
      </div>

      {/* Progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          backgroundColor: 'rgba(255,255,255,0.3)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${(frame / (fps * 60)) * 100}%`, // Assuming 60 second video
            backgroundColor: '#FFE500',
            transition: 'width 0.1s linear',
          }}
        />
      </div>
    </div>
  );
};

// Example composition for preview
export const TikTokStoryComposition = () => {
  return (
    <Composition
      id="TikTokStory"
      component={TikTokStory}
      durationInFrames={60 * 30} // 60 seconds at 30fps
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        story: {
          title: "AI Story Example",
          audioFile: "audio/narration.mp3",
          backgroundMusic: "audio/background.mp3",
          segments: [
            {
              text: "Once upon a time in a digital world",
              image: "scene1.jpg",
              startTime: 0,
              duration: 5,
              words: [
                { word: "Once", start: 0, end: 0.5 },
                { word: "upon", start: 0.5, end: 0.8 },
                { word: "a", start: 0.8, end: 0.9 },
                { word: "time", start: 0.9, end: 1.3 },
                { word: "in", start: 1.3, end: 1.5 },
                { word: "a", start: 1.5, end: 1.6 },
                { word: "digital", start: 1.6, end: 2.2 },
                { word: "world", start: 2.2, end: 2.8 },
              ],
            },
          ],
        },
      }}
    />
  );
};