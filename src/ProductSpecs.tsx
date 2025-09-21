import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
} from 'remotion';

interface ProductSpec {
  icon: string;
  label: string;
  value: string;
  suffix?: string;
}

export const ProductSpecs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const specs: ProductSpec[] = [
    { icon: '⚡', label: 'Processing Speed', value: '3.2', suffix: 'GHz' },
    { icon: '💾', label: 'Memory', value: '32', suffix: 'GB RAM' },
    { icon: '🔋', label: 'Battery Life', value: '18', suffix: 'Hours' },
    { icon: '📱', label: 'Display', value: '120', suffix: 'Hz Refresh' },
    { icon: '📸', label: 'Camera', value: '108', suffix: 'MP' },
    { icon: '🚀', label: 'Performance', value: '99', suffix: '% Score' },
  ];

  // Main container animation
  const containerScale = spring({
    frame,
    fps,
    from: 0.8,
    to: 1,
    config: {
      damping: 200,
      stiffness: 100,
      mass: 1,
    },
  });

  const containerOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* Background particles effect */}
      <div style={{ position: 'absolute', width: '100%', height: '100%', overflow: 'hidden' }}>
        {[...Array(20)].map((_, i) => {
          const randomDelay = i * 3;
          const particleY = interpolate(
            frame,
            [randomDelay, randomDelay + 120],
            [1080, -50],
            {
              extrapolateRight: 'clamp',
              extrapolateLeft: 'clamp',
            }
          );
          const particleOpacity = interpolate(
            frame,
            [randomDelay, randomDelay + 30, randomDelay + 90, randomDelay + 120],
            [0, 0.3, 0.3, 0],
            {
              extrapolateRight: 'clamp',
              extrapolateLeft: 'clamp',
            }
          );
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${(i * 5) % 100}%`,
                top: particleY,
                width: 4,
                height: 4,
                borderRadius: '50%',
                backgroundColor: 'white',
                opacity: particleOpacity,
              }}
            />
          );
        })}
      </div>

      <div
        style={{
          transform: `scale(${containerScale})`,
          opacity: containerOpacity,
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: 30,
          padding: 60,
          boxShadow: '0 30px 60px rgba(0,0,0,0.2)',
          maxWidth: 1400,
          width: '90%',
        }}
      >
        {/* Title */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 'bold',
            marginBottom: 20,
            textAlign: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            opacity: interpolate(frame, [10, 30], [0, 1], {
              extrapolateRight: 'clamp',
            }),
            transform: `translateY(${interpolate(frame, [10, 30], [30, 0], {
              extrapolateRight: 'clamp',
            })}px)`,
          }}
        >
          PRO SPECIFICATIONS
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 28,
            color: '#666',
            marginBottom: 60,
            textAlign: 'center',
            opacity: interpolate(frame, [20, 40], [0, 1], {
              extrapolateRight: 'clamp',
            }),
          }}
        >
          Next Generation Performance
        </div>

        {/* Specs Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 40,
          }}
        >
          {specs.map((spec, index) => {
            const delay = 30 + index * 8;
            
            const itemSpring = spring({
              frame: frame - delay,
              fps,
              from: 0,
              to: 1,
              config: {
                damping: 200,
                stiffness: 100,
                mass: 0.5,
              },
            });

            const numberValue = interpolate(
              frame,
              [delay + 20, delay + 50],
              [0, parseFloat(spec.value)],
              {
                extrapolateRight: 'clamp',
                extrapolateLeft: 'clamp',
              }
            );

            return (
              <div
                key={index}
                style={{
                  transform: `scale(${itemSpring}) translateY(${interpolate(
                    itemSpring,
                    [0, 1],
                    [20, 0]
                  )}px)`,
                  opacity: itemSpring,
                  background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                  borderRadius: 20,
                  padding: 30,
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Animated background */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                    transform: `translateX(${interpolate(
                      frame,
                      [delay, delay + 60],
                      [-100, 0],
                      {
                        extrapolateRight: 'clamp',
                      }
                    )}%)`,
                  }}
                />

                {/* Icon */}
                <div
                  style={{
                    fontSize: 48,
                    marginBottom: 15,
                    transform: `rotate(${interpolate(
                      frame,
                      [delay + 10, delay + 40],
                      [0, 360],
                      {
                        extrapolateRight: 'clamp',
                      }
                    )}deg)`,
                  }}
                >
                  {spec.icon}
                </div>

                {/* Label */}
                <div
                  style={{
                    fontSize: 18,
                    color: '#666',
                    marginBottom: 10,
                    fontWeight: 500,
                  }}
                >
                  {spec.label}
                </div>

                {/* Animated Value */}
                <div
                  style={{
                    fontSize: 48,
                    fontWeight: 'bold',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {numberValue.toFixed(spec.value.includes('.') ? 1 : 0)}
                  <span style={{ fontSize: 24, marginLeft: 5 }}>{spec.suffix}</span>
                </div>

                {/* Progress bar */}
                <div
                  style={{
                    height: 4,
                    background: 'rgba(0,0,0,0.1)',
                    borderRadius: 2,
                    marginTop: 15,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      background: 'linear-gradient(90deg, #667eea, #764ba2)',
                      width: `${interpolate(
                        frame,
                        [delay + 30, delay + 60],
                        [0, (parseFloat(spec.value) / 120) * 100],
                        {
                          extrapolateRight: 'clamp',
                        }
                      )}%`,
                      borderRadius: 2,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom tagline */}
        <div
          style={{
            marginTop: 60,
            textAlign: 'center',
            fontSize: 24,
            color: '#888',
            letterSpacing: 3,
            textTransform: 'uppercase',
            opacity: interpolate(frame, [90, 120], [0, 1], {
              extrapolateRight: 'clamp',
            }),
          }}
        >
          Engineered for Excellence
        </div>
      </div>
    </AbsoluteFill>
  );
};