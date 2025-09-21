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

// Extended story with all available images
const extendedStory = {
  title: "Catedral de Chalatenango - Historia Visual",
  audioFile: "audio/catedral_narration.mp3",
  backgroundMusic: "audio/background.mp3",
  // All available images in the stories folder
  availableImages: [
    "catedral-chalatenango-1959.jpg",
    "catedral-chalatenango-1997.jpg",
    "restauracion-catedral-chalatenango-2011.jpg",
    "images (4).jpeg",
    "images (6).jpeg",
    "images (7).jpeg",
    "images (8).jpeg",
  ],
  segments: [
    {
      text: "En el corazón de Chalatenango se alza majestuosa",
      image: "images/stories/images (4).jpeg",
      startTime: 0,
      duration: 4,
    },
    {
      text: "La Catedral de San Juan Bautista",
      image: "images/stories/images (8).jpeg", // Using the 8th image
      startTime: 4,
      duration: 3,
    },
    {
      text: "Testigo de historia desde mil ochocientos",
      image: "images/stories/catedral-chalatenango-1959.jpg",
      startTime: 7,
      duration: 3.5,
    },
    {
      text: "Sus torres blancas tocan el cielo chalate",
      image: "images/stories/catedral-chalatenango-1997.jpg",
      startTime: 10.5,
      duration: 3.5,
    },
    {
      text: "Un símbolo de fe y esperanza",
      image: "images/stories/restauracion-catedral-chalatenango-2011.jpg",
      startTime: 14,
      duration: 3,
    },
    {
      text: "Visita Chalatenango y conoce su historia",
      image: "images/stories/images (6).jpeg",
      startTime: 17,
      duration: 3,
    },
  ],
};

// Image carousel component - shows multiple images in one segment
const ImageMontage: React.FC<{
  images: string[];
  duration: number;
}> = ({ images, duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = frame / (duration * fps);

  // Cycle through images
  const imageIndex = Math.floor(progress * images.length) % images.length;
  const currentImage = images[imageIndex];

  const scale = interpolate(
    frame % 30,
    [0, 15, 30],
    [1.1, 1.15, 1.1],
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
        src={staticFile(`images/stories/${currentImage}`)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.7) 100%)',
        }}
      />
    </div>
  );
};

// Simple subtitle without word-by-word (since we have the complete audio)
const SimpleSubtitle: React.FC<{
  text: string;
}> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = spring({
    frame,
    fps,
    config: { damping: 100 },
  });

  const scale = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '20%',
        left: '5%',
        right: '5%',
        textAlign: 'center',
        zIndex: 10,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          fontSize: 40,
          fontWeight: 900,
          fontFamily: 'Impact, Arial Black, sans-serif',
          textTransform: 'uppercase',
          color: '#FFFFFF',
          WebkitTextStroke: '3px black',
          textStroke: '3px black',
          paintOrder: 'stroke fill',
          filter: 'drop-shadow(0 0 20px rgba(0,0,0,0.9))',
          lineHeight: 1.2,
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const CatedralExtendedStory: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <div style={{ flex: 1, backgroundColor: '#000' }}>
      {/* Background Music */}
      {extendedStory.backgroundMusic && (
        <Audio
          src={staticFile(extendedStory.backgroundMusic)}
          volume={0.4}
          startFrom={0}
        />
      )}

      {/* Narration */}
      {extendedStory.audioFile && (
        <Audio
          src={staticFile(extendedStory.audioFile)}
          volume={1}
        />
      )}

      {/* Story Segments */}
      {extendedStory.segments.map((segment, index) => (
        <Sequence
          key={index}
          from={segment.startTime * fps}
          durationInFrames={segment.duration * fps}
        >
          {/* For the last segment, show a montage of all images */}
          {index === extendedStory.segments.length - 1 ? (
            <ImageMontage
              images={extendedStory.availableImages}
              duration={segment.duration}
            />
          ) : (
            <ImageMontage
              images={[segment.image.replace('images/stories/', '')]}
              duration={segment.duration}
            />
          )}
          <SimpleSubtitle text={segment.text} />
        </Sequence>
      ))}

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 0,
          right: 0,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 32,
            fontWeight: 800,
            color: 'white',
            textShadow: '0 3px 10px rgba(0,0,0,0.9)',
            letterSpacing: '2px',
          }}
        >
          CATEDRAL DE CHALATENANGO
        </div>
        <div
          style={{
            fontSize: 16,
            color: '#FFD700',
            marginTop: 5,
          }}
        >
          🇸🇻 El Salvador
        </div>
      </div>

      {/* Timeline indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 5,
          left: '10%',
          right: '10%',
          height: 3,
          backgroundColor: 'rgba(255,255,255,0.2)',
          borderRadius: 2,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${(useCurrentFrame() / (20 * fps)) * 100}%`,
            background: 'linear-gradient(90deg, #FFD700, #FFA500)',
            borderRadius: 2,
          }}
        />
      </div>
    </div>
  );
};