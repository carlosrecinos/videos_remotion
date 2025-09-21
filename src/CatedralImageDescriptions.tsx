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

// Detailed descriptions based on image analysis with exact audio timings
const imageDescriptions = {
  title: "Catedral de Chalatenango - Un Viaje Visual",
  audioFile: "audio/catedral_descriptions.mp3", // Generated with Edge TTS
  backgroundMusic: "audio/background.mp3",
  segments: [
    {
      image: "images/stories/catedral-chalatenango-1959.jpg",
      text: "Mil novecientos cincuenta y nueve, la catedral muestra el paso del tiempo con su torre del reloj prominente",
      startTime: 0.05,
      duration: 6.875,
      description: "1959 - Foto histórica"
    },
    {
      image: "images/stories/catedral-chalatenango-1997.jpg",
      text: "En los noventa, las montañas de fondo abrazan la catedral blanca bajo el cielo azul salvadoreño",
      startTime: 6.925,
      duration: 6.457,
      description: "1997 - Vista con montañas"
    },
    {
      image: "images/stories/restauracion-catedral-chalatenango-2011.jpg",
      text: "Dos mil once marca la restauración, con andamios y la cúpula verde esperando su renovación",
      startTime: 13.382,
      duration: 6.631,
      description: "2011 - Restauración"
    },
    {
      image: "images/stories/images (4).jpeg",
      text: "Hoy la catedral luce restaurada, con sus tres cúpulas verdes brillando después de la lluvia",
      startTime: 20.013,
      duration: 6.283,
      description: "Actualidad - Vista lateral"
    },
    {
      image: "images/stories/images (6).jpeg",
      text: "De noche, iluminada como un faro de esperanza, vigila la ciudad dormida de Chalatenango",
      startTime: 26.296,
      duration: 6.765,
      description: "Vista nocturna"
    },
    {
      image: "images/stories/images (7).jpeg",
      text: "Por dentro, arcos coloniales y bancas de madera esperan a los feligreses bajo la luz dorada",
      startTime: 33.061,
      duration: 6.337,
      description: "Interior"
    },
    {
      image: "images/stories/images (8).jpeg",
      text: "La Catedral de San Juan Bautista, patrimonio vivo de Chalatenango para las nuevas generaciones",
      startTime: 39.398,
      duration: 6.738,
      description: "Vista frontal"
    }
  ]
};

// Enhanced subtitle component with description
const DescriptiveSubtitle: React.FC<{
  segment: any;
  startTime: number;
}> = ({ segment, startTime }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localTime = frame / fps;
  const globalTime = startTime + localTime;

  const opacity = spring({
    frame,
    fps,
    config: { damping: 100 },
  });

  return (
    <>
      {/* Year/Description Badge */}
      <div
        style={{
          position: 'absolute',
          top: 80,
          left: 30,
          zIndex: 10,
          opacity,
        }}
      >
        <div
          style={{
            background: 'rgba(0, 0, 0, 0.8)',
            padding: '8px 16px',
            borderRadius: 20,
            backdropFilter: 'blur(10px)',
          }}
        >
          <div
            style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#FFD700',
              fontFamily: 'system-ui, sans-serif',
            }}
          >
            {segment.description}
          </div>
        </div>
      </div>

      {/* Main subtitle */}
      <div
        style={{
          position: 'absolute',
          bottom: '12%',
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
            maxWidth: '95%',
          }}
        >
          <div
            style={{
              fontSize: 38,
              fontWeight: 900,
              fontFamily: 'Impact, Arial Black, sans-serif',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              color: '#FFFFFF',
              WebkitTextStroke: '2.5px black',
              textStroke: '2.5px black',
              paintOrder: 'stroke fill',
              filter: 'drop-shadow(0 0 15px rgba(0,0,0,0.9))',
              lineHeight: 1.3,
            }}
          >
            {segment.text}
          </div>
        </div>
      </div>
    </>
  );
};

// Smooth left-to-right panning that scrolls the full image width
const ImageWithTransition: React.FC<{
  src: string;
  duration: number;
  index: number;
}> = ({ src, duration, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { width: videoWidth, height: videoHeight } = useVideoConfig();

  // Calculate scale to ensure image covers height while showing extra width for panning
  // For horizontal images, we need to scale up to match video height
  const scale = 1.5; // Scale up to have extra width for panning

  // Calculate the actual image width after scaling
  // Assuming horizontal images are roughly 16:9 or wider
  const scaledImageWidth = videoWidth * scale * 1.5; // Extra width for horizontal images
  const extraWidth = scaledImageWidth - videoWidth;

  // Pan from showing left edge to showing right edge
  const translateX = interpolate(
    frame,
    [0, duration * fps],
    [0, -extraWidth], // Start at 0, pan left to show the rest of the image
    { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' }
  );

  // No vertical movement - keep it stable
  const translateY = 0;

  // Smooth fade transitions
  const opacity = interpolate(
    frame,
    [0, 10, duration * fps - 10, duration * fps],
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
          minWidth: '150%', // Ensure we have width to pan
          position: 'absolute',
          left: 0,
          top: 0,
          objectFit: 'cover',
          transform: `scale(${scale}) translateX(${translateX}px)`,
          transformOrigin: 'left center', // Pan from left edge
        }}
      />
      {/* Gradient overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.5) 100%)',
        }}
      />
    </div>
  );
};

// Main component
export const CatedralImageDescriptions: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const currentTime = frame / fps;

  return (
    <div style={{ flex: 1, backgroundColor: '#000' }}>
      {/* Background Music */}
      {imageDescriptions.backgroundMusic && (
        <Audio
          src={staticFile(imageDescriptions.backgroundMusic)}
          volume={0.4}
          startFrom={0}
        />
      )}

      {/* Narration (when generated) */}
      {imageDescriptions.audioFile && (
        <Audio
          src={staticFile(imageDescriptions.audioFile)}
          volume={1}
        />
      )}

      {/* Image Segments with Descriptions */}
      {imageDescriptions.segments.map((segment, index) => (
        <Sequence
          key={index}
          from={segment.startTime * fps}
          durationInFrames={segment.duration * fps}
        >
          <ImageWithTransition
            src={segment.image}
            duration={segment.duration}
            index={index}
          />
          <DescriptiveSubtitle
            segment={segment}
            startTime={segment.startTime}
          />
        </Sequence>
      ))}

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: 25,
          left: 0,
          right: 0,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: 'white',
            textShadow: '0 3px 10px rgba(0,0,0,0.9)',
            letterSpacing: '2px',
            opacity: interpolate(frame, [0, 30], [0, 1]),
          }}
        >
          CATEDRAL DE CHALATENANGO
        </div>
        <div
          style={{
            fontSize: 14,
            color: '#FFD700',
            marginTop: 3,
            opacity: interpolate(frame, [15, 45], [0, 1]),
          }}
        >
          Un Viaje a Través del Tiempo
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          backgroundColor: 'rgba(255,255,255,0.2)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${(currentTime / 46.2) * 100}%`, // 46.2 seconds total
            background: 'linear-gradient(90deg, #FFD700 0%, #FFA500 100%)',
            boxShadow: '0 0 10px rgba(255, 215, 0, 0.5)',
          }}
        />
      </div>
    </div>
  );
};