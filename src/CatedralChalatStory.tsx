import React from 'react';
import {
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  Audio,
  Img,
  staticFile,
  interpolate,
  spring,
} from 'remotion';

// Story segments for Catedral de Chalatenango
// Audio generated with Edge TTS (es-SV-LorenaNeural)
// Alternative male voice available: "audio/catedral_narration_male.mp3"
const chalatenangoStory = {
  title: "Catedral de Chalatenango",
  audioFile: "audio/catedral_narration.mp3", // Female voice (Lorena)
  backgroundMusic: "audio/background.mp3",
  segments: [
    {
      text: "En el corazón de Chalatenango se alza majestuosa",
      image: "images/stories/images (4).jpeg", // Vista actual de la catedral
      startTime: 0,
      duration: 4,
      words: [
        { word: "En", start: 0, end: 0.2 },
        { word: "el", start: 0.2, end: 0.3 },
        { word: "corazón", start: 0.3, end: 0.7 },
        { word: "de", start: 0.7, end: 0.8 },
        { word: "Chalatenango", start: 0.8, end: 1.5 },
        { word: "se", start: 1.5, end: 1.7 },
        { word: "alza", start: 1.7, end: 2.0 },
        { word: "majestuosa", start: 2.0, end: 2.8 },
      ],
    },
    {
      text: "La Catedral de San Juan Bautista",
      image: "images/stories/images (6).jpeg", // Vista frontal
      startTime: 4,
      duration: 3,
      words: [
        { word: "La", start: 4, end: 4.2 },
        { word: "Catedral", start: 4.2, end: 4.7 },
        { word: "de", start: 4.7, end: 4.9 },
        { word: "San", start: 4.9, end: 5.2 },
        { word: "Juan", start: 5.2, end: 5.5 },
        { word: "Bautista", start: 5.5, end: 6.0 },
      ],
    },
    {
      text: "Testigo de historia desde mil ochocientos",
      image: "images/stories/catedral-chalatenango-1959.jpg", // Foto histórica 1959
      startTime: 7,
      duration: 3.5,
      words: [
        { word: "Testigo", start: 7, end: 7.4 },
        { word: "de", start: 7.4, end: 7.5 },
        { word: "historia", start: 7.5, end: 8.0 },
        { word: "desde", start: 8.0, end: 8.3 },
        { word: "mil", start: 8.3, end: 8.5 },
        { word: "ochocientos", start: 8.5, end: 9.2 },
      ],
    },
    {
      text: "Sus torres blancas tocan el cielo chalate",
      image: "images/stories/catedral-chalatenango-1997.jpg", // Vista 1997
      startTime: 10.5,
      duration: 3.5,
      words: [
        { word: "Sus", start: 10.5, end: 10.7 },
        { word: "torres", start: 10.7, end: 11.1 },
        { word: "blancas", start: 11.1, end: 11.5 },
        { word: "tocan", start: 11.5, end: 11.9 },
        { word: "el", start: 11.9, end: 12.0 },
        { word: "cielo", start: 12.0, end: 12.4 },
        { word: "chalate", start: 12.4, end: 13.0 },
      ],
    },
    {
      text: "Un símbolo de fe y esperanza",
      image: "images/stories/restauracion-catedral-chalatenango-2011.jpg", // Restauración 2011
      startTime: 14,
      duration: 3,
      words: [
        { word: "Un", start: 14, end: 14.2 },
        { word: "símbolo", start: 14.2, end: 14.7 },
        { word: "de", start: 14.7, end: 14.9 },
        { word: "fe", start: 14.9, end: 15.2 },
        { word: "y", start: 15.2, end: 15.3 },
        { word: "esperanza", start: 15.3, end: 16.0 },
      ],
    },
    {
      text: "Visita Chalatenango y conoce su historia",
      image: "images/stories/images (7).jpeg", // Vista actual
      startTime: 17,
      duration: 3,
      words: [
        { word: "Visita", start: 17, end: 17.4 },
        { word: "Chalatenango", start: 17.4, end: 18.1 },
        { word: "y", start: 18.1, end: 18.2 },
        { word: "conoce", start: 18.2, end: 18.6 },
        { word: "su", start: 18.6, end: 18.7 },
        { word: "historia", start: 18.7, end: 19.3 },
      ],
    },
  ],
};

// Subtitle component - TikTok style with stroke text
const Subtitles: React.FC<{
  segment: any;
  startTime: number;
}> = ({ segment, startTime }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Calculate actual global time for this segment
  const localTime = frame / fps;
  const globalTime = startTime + localTime;

  // Entrance animation for the whole subtitle block
  const opacity = spring({
    frame,
    fps,
    config: { damping: 100 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '15%',
        left: 0,
        right: 0,
        textAlign: 'center',
        zIndex: 10,
        padding: '0 20px',
        opacity,
      }}
    >
      <div
        style={{
          display: 'inline-block',
          maxWidth: '90%',
        }}
      >
        {segment.words.map((word: any, i: number) => {
          const isActive = globalTime >= word.start && globalTime <= word.end;
          const wordStart = word.start - startTime;
          const wordOpacity = spring({
            frame: frame - wordStart * fps,
            fps,
            config: { damping: 100 },
          });

          return (
            <span
              key={i}
              style={{
                fontSize: 42,
                fontWeight: 900,
                fontFamily: 'Impact, Arial Black, sans-serif',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: isActive ? '#FFFF00' : '#FFFFFF',
                WebkitTextStroke: '3px black',
                textStroke: '3px black',
                paintOrder: 'stroke fill',
                filter: isActive
                  ? 'drop-shadow(0 0 20px rgba(255,255,0,0.9))'
                  : 'drop-shadow(4px 4px 8px rgba(0,0,0,0.9))',
                margin: '0 6px',
                display: 'inline-block',
                opacity: localTime >= wordStart ? wordOpacity : 0,
                transition: 'color 0.2s, filter 0.2s',
                transform: isActive ? 'scale(1.15) translateY(-5px)' : 'scale(1)',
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

// Smooth left-to-right panning across full image width
const StoryImage: React.FC<{
  src: string;
  duration: number;
  index?: number;
}> = ({ src, duration, index = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { width: videoWidth } = useVideoConfig();

  // Scale to ensure we have extra width for panning
  const scale = 1.4; // Scale up for horizontal images

  // Calculate how much extra width we have for panning
  const scaledImageWidth = videoWidth * scale * 1.4; // Assume horizontal aspect ratio
  const extraWidth = scaledImageWidth - videoWidth;

  // Pan from left edge to right edge
  const translateX = interpolate(
    frame,
    [0, duration * fps],
    [0, -extraWidth], // Start showing left, end showing right
    { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' }
  );

  // No vertical movement
  const translateY = 0;

  const opacity = interpolate(
    frame,
    [0, 8, duration * fps - 8, duration * fps],
    [0, 1, 1, 0],
    { extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        opacity,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          height: '100%',
          width: 'auto',
          minWidth: '140%',
          position: 'absolute',
          left: 0,
          top: 0,
          objectFit: 'cover',
          transform: `scale(${scale}) translateX(${translateX}px)`,
          transformOrigin: 'left center',
        }}
      />
      {/* Gradient overlay for text visibility */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.6) 100%)',
        }}
      />
    </div>
  );
};

// Main Catedral Story Component
export const CatedralChalatStory: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const currentTime = frame / fps;

  return (
    <div style={{ flex: 1, backgroundColor: '#000' }}>
      {/* Background Music - only render if provided */}
      {chalatenangoStory.backgroundMusic && (
        <Audio
          src={staticFile(chalatenangoStory.backgroundMusic)}
          volume={0.45}
          startFrom={0}
        />
      )}

      {/* Narration Audio - only render if provided */}
      {chalatenangoStory.audioFile && (
        <Audio
          src={staticFile(chalatenangoStory.audioFile)}
          volume={1}
        />
      )}

      {/* Story Segments */}
      {chalatenangoStory.segments.map((segment, index) => (
        <Sequence
          key={index}
          from={segment.startTime * fps}
          durationInFrames={segment.duration * fps}
        >
          <StoryImage
            src={segment.image}
            duration={segment.duration}
            index={index}
          />
          <Subtitles
            segment={segment}
            startTime={segment.startTime}
          />
        </Sequence>
      ))}

      {/* Title overlay */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 30,
          right: 30,
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            color: 'white',
            fontSize: 42,
            fontWeight: 'bold',
            textShadow: '3px 3px 8px rgba(0,0,0,0.9)',
            fontFamily: 'Inter, system-ui',
            letterSpacing: '1px',
            margin: 0,
          }}
        >
          {chalatenangoStory.title}
        </h1>
        <div
          style={{
            marginTop: 10,
            fontSize: 20,
            color: '#FFD700',
            textShadow: '2px 2px 4px rgba(0,0,0,0.9)',
          }}
        >
          El Salvador 🇸🇻
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 4,
          backgroundColor: 'rgba(255,255,255,0.2)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${(currentTime / 20) * 100}%`,
            background: 'linear-gradient(90deg, #FFD700 0%, #FFA500 100%)',
            transition: 'width 0.1s linear',
            boxShadow: '0 0 10px rgba(255, 215, 0, 0.5)',
          }}
        />
      </div>
    </div>
  );
};