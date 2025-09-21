import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
} from "remotion";

export const ChalatechStory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo animation - AWESOME & PROFESSIONAL
  const logoScale = spring({
    frame,
    fps,
    from: 0,
    to: 1,
    config: {
      damping: 200,
      stiffness: 100,
      mass: 0.8,
    },
  });

  const logoOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  const logoGlow = interpolate(frame, [15, 45], [0, 1], {
    extrapolateRight: "clamp",
  });

  const logoFloat = Math.sin(frame * 0.03) * 3;

  const titleOpacity = interpolate(frame, [10, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(frame, [15, 25], [0, 1], {
    extrapolateRight: "clamp",
  });

  const services = [
    { icon: "🌐", text: "Sitios web", delay: 30 },
    { icon: "📱", text: "Apps móviles (Android & iPhone)", delay: 40 },
    { icon: "💻", text: "Plataformas web", delay: 50 },
    { icon: "🧾", text: "Facturación Electrónica", delay: 60 },
    { icon: "🤖", text: "Integración de Inteligencia Artificial", delay: 70 },
  ];

  const contactDelay = 100;
  const ctaDelay = 130;

  // Wave animation background
  const WaveBackground = () => {
    const dots = [];
    const dotsPerRow = 30;
    const rows = 40;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < dotsPerRow; col++) {
        const index = row * dotsPerRow + col;
        const x = (col / dotsPerRow) * 1080;
        const baseY = (row / rows) * 1920;

        // Create wave effect
        const waveOffset =
          Math.sin((col / dotsPerRow) * Math.PI * 2 + frame * 0.05) * 20;
        const rowWave =
          Math.sin((row / rows) * Math.PI * 3 - frame * 0.03) * 15;
        const y = baseY + waveOffset + rowWave;

        // Pulsing opacity
        const opacityWave = Math.sin((index + frame) * 0.02) * 0.3 + 0.4;
        const distanceFromCenter =
          Math.abs(col - dotsPerRow / 2) / (dotsPerRow / 2);
        const opacity = opacityWave * (1 - distanceFromCenter * 0.5);

        // Color gradient effect
        const hue = (frame * 0.5 + index * 0.5) % 360;
        const color = row > rows * 0.6 ? "#FF69B4" : "#7B68EE";

        dots.push(
          <circle
            key={index}
            cx={x}
            cy={y}
            r={2 + Math.sin(index + frame * 0.05) * 1}
            fill={color}
            opacity={opacity}
          />,
        );
      }
    }

    return (
      <svg
        width="1080"
        height="1920"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        {dots}
      </svg>
    );
  };

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #1a1b5e 0%, #2d2e7f 100%)",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
      }}
    >
      {/* Animated wave background */}
      <WaveBackground />

      {/* Gradient overlay for depth */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at center, transparent 0%, rgba(26, 27, 94, 0.4) 100%)",
        }}
      />

      {/* Main container */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "120px 35px 160px 35px", // Top and bottom safe areas for Instagram Stories
          height: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header Section */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Logo */}
          <div
            style={{
              transform: `
                scale(${logoScale}) 
                rotate(${interpolate(logoScale, [0, 1], [360, 0])}deg)
                translateY(${logoFloat}px)
              `,
              marginBottom: 25,
              opacity: logoOpacity,
              filter: `
                drop-shadow(0 15px 35px rgba(0,0,0,0.4))
                drop-shadow(0 0 ${interpolate(logoGlow, [0, 1], [0, 40])}px rgba(255,255,255,0.3))
                brightness(${interpolate(logoGlow, [0, 1], [1, 1.2])})
              `,
              transition: "all 0.3s ease-out",
            }}
          >
            {/* Animated ring behind logo */}
            <div
              style={{
                position: "absolute",
                width: 180,
                height: 180,
                borderRadius: "50%",
                border: `3px solid rgba(255,255,255,${interpolate(logoGlow, [0, 1], [0, 0.2])})`,
                top: -20,
                left: -20,
                animation: frame > 15 ? "pulse 2s infinite" : "none",
                transform: `rotate(${frame * 0.5}deg)`,
              }}
            />

            {/* Outer glow ring */}
            <div
              style={{
                position: "absolute",
                width: 200,
                height: 200,
                borderRadius: "50%",
                background: `radial-gradient(circle, rgba(255,255,255,${interpolate(logoGlow, [0, 1], [0, 0.1])}) 0%, transparent 70%)`,
                top: -30,
                left: -30,
                transform: `rotate(${-frame * 0.3}deg)`,
              }}
            />

            <Img
              src={staticFile("images/chalatech_logo_white.svg")}
              style={{
                width: 140,
                height: 140,
                position: "relative",
                zIndex: 2,
              }}
            />

            {/* Sparkle effects */}
            {[...Array(6)].map((_, i) => {
              const angle = i * 60 + frame * 2;
              const distance = 90 + Math.sin((frame + i * 20) * 0.05) * 10;
              const sparkleX = Math.cos((angle * Math.PI) / 180) * distance;
              const sparkleY = Math.sin((angle * Math.PI) / 180) * distance;
              const sparkleOpacity =
                interpolate(
                  Math.sin((frame + i * 30) * 0.08),
                  [-1, 1],
                  [0.3, 0.8],
                ) * logoGlow;

              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    width: 4,
                    height: 4,
                    background: "white",
                    borderRadius: "50%",
                    top: 70 + sparkleY,
                    left: 70 + sparkleX,
                    opacity: sparkleOpacity,
                    boxShadow: `0 0 10px rgba(255,255,255,${sparkleOpacity})`,
                    transform: `scale(${interpolate(sparkleOpacity, [0, 1], [0.5, 1.5])})`,
                  }}
                />
              );
            })}
          </div>

          {/* Company name */}
          <div
            style={{
              fontSize: 88,
              fontWeight: 800,
              color: "white",
              marginBottom: 15,
              opacity: titleOpacity,
              transform: `translateY(${interpolate(titleOpacity, [0, 1], [30, 0])}px)`,
              textAlign: "center",
              letterSpacing: "-1px",
              textShadow: "0 4px 20px rgba(0,0,0,0.3)",
            }}
          >
            Chalatech
          </div>

          {/* Tagline */}
          <div
            style={{
              fontSize: 42,
              fontWeight: 600,
              color: "rgba(255, 255, 255, 0.95)",
              opacity: subtitleOpacity,
              textAlign: "center",
              lineHeight: 1.4,
              maxWidth: 950,
              letterSpacing: "0.5px",
            }}
          >
            Desarrollamos soluciones digitales a tu medida
          </div>
        </div>

        {/* Services */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            width: "100%",
            maxWidth: 800,
            flex: "1",
            justifyContent: "center",
          }}
        >
          {services.map((service, index) => {
            const serviceSpring = spring({
              frame: frame - service.delay,
              fps,
              from: 0,
              to: 1,
              config: {
                damping: 100,
                stiffness: 200,
                mass: 0.3,
              },
            });

            return (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  opacity: serviceSpring,
                  transform: `translateX(${interpolate(
                    serviceSpring,
                    [0, 1],
                    [-50, 0],
                  )}px) scale(${interpolate(serviceSpring, [0, 1], [0.8, 1])})`,
                  background:
                    "linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.08) 100%)",
                  borderRadius: 20,
                  padding: "18px 25px",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255, 255, 255, 0.25)",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
                }}
              >
                <span style={{ fontSize: 44 }}>{service.icon}</span>
                <span
                  style={{
                    fontSize: 32,
                    color: "white",
                    fontWeight: 500,
                    letterSpacing: "0.3px",
                  }}
                >
                  {service.text}
                </span>
              </div>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 25,
          }}
        >
          {/* Contact info */}
          <div
            style={{
              opacity: interpolate(
                frame,
                [contactDelay, contactDelay + 20],
                [0, 1],
                {
                  extrapolateRight: "clamp",
                },
              ),
              transform: `translateY(${interpolate(
                frame,
                [contactDelay, contactDelay + 20],
                [30, 0],
                {
                  extrapolateRight: "clamp",
                },
              )}px) scale(${interpolate(
                frame,
                [contactDelay, contactDelay + 20],
                [0.9, 1],
                {
                  extrapolateRight: "clamp",
                },
              )})`,
              background:
                "linear-gradient(135deg, rgba(255, 105, 180, 0.15) 0%, rgba(123, 104, 238, 0.15) 100%)",
              borderRadius: 25,
              padding: "30px 40px",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              boxShadow: "0 10px 40px rgba(255, 105, 180, 0.1)",
            }}
          >
            <div
              style={{
                fontSize: 38,
                fontWeight: 600,
                color: "white",
                marginBottom: 20,
                textAlign: "center",
                letterSpacing: "0.5px",
              }}
            >
              Contáctanos:
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 16,
                fontSize: 30,
                color: "rgba(255, 255, 255, 0.95)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
                  <path d="M2 12h20" stroke="white" strokeWidth="2"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="white" strokeWidth="2"/>
                </svg>
                <span style={{ fontWeight: 500 }}>chalatech.com</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points="22,6 12,13 2,6"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span style={{ fontWeight: 500 }}>info@chalatech.com</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 15 }}>
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1468 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.271 2.11999 4.18C2.095 3.90347 2.12787 3.62476 2.21649 3.36162C2.30512 3.09849 2.44756 2.85669 2.63476 2.65162C2.82196 2.44655 3.0498 2.28271 3.30379 2.17052C3.55777 2.05833 3.83233 2.00026 4.10999 2H7.10999C7.59344 1.99522 8.06544 2.16708 8.43178 2.48353C8.79812 2.79999 9.03 3.23945 9.08999 3.72C9.20022 4.68007 9.40672 5.62273 9.70999 6.53C9.83753 6.88792 9.86718 7.27691 9.79622 7.65088C9.72525 8.02485 9.55618 8.36811 9.30999 8.64L8.08999 9.86C9.51355 12.3135 11.6865 14.4865 14.14 15.91L15.36 14.69C15.6319 14.4438 15.9751 14.2747 16.3491 14.2038C16.7231 14.1328 17.1121 14.1625 17.47 14.29C18.3773 14.5933 19.3199 14.7998 20.28 14.91C20.7658 14.9698 21.2094 15.2049 21.5265 15.5775C21.8437 15.9501 22.0122 16.4297 22 16.92Z"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span style={{ fontWeight: 500 }}>+503 6315 3522</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div
            style={{
              opacity: interpolate(frame, [ctaDelay, ctaDelay + 20], [0, 1], {
                extrapolateRight: "clamp",
              }),
              transform: `scale(${interpolate(
                frame,
                [ctaDelay, ctaDelay + 20],
                [0.8, 1],
                {
                  extrapolateRight: "clamp",
                },
              )})`,
            }}
          >
            <div
              style={{
                fontSize: 36,
                fontWeight: 700,
                color: "white",
                background: "#ef3d32",
                padding: "24px 50px",
                borderRadius: 50,
                boxShadow: "0 10px 40px rgba(239, 61, 50, 0.4)",
                transform: `scale(${interpolate(
                  Math.sin(frame * 0.08),
                  [-1, 1],
                  [0.95, 1.05],
                )})`,
                letterSpacing: "0.5px",
              }}
            >
              ¡Hagamos crecer tu negocio!
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
