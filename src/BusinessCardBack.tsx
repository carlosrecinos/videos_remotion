import React from "react";
import {
  AbsoluteFill,
} from "remotion";

export const BusinessCardBack: React.FC = () => {
  const services = [
    { icon: "🌐", text: "Sitios Web" },
    { icon: "📱", text: "Apps Móviles" },
    { icon: "💻", text: "Plataformas Web" },
    { icon: "🤖", text: "IA & Automatización" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #1a1b5e 0%, #2d2e7f 100%)",
        fontFamily: '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Geometric background pattern */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.1,
        }}
      >
        {/* Digital grid pattern */}
        <svg
          width="100%"
          height="100%"
          style={{ position: "absolute" }}
        >
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Digital nodes */}
        {[...Array(8)].map((_, i) => {
          const x = (i % 4) * 25 + 12.5;
          const y = Math.floor(i / 4) * 50 + 25;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                width: "4px",
                height: "4px",
                background: "rgba(255, 105, 180, 0.4)",
                borderRadius: "50%",
                boxShadow: "0 0 8px rgba(255, 105, 180, 0.3)",
              }}
            />
          );
        })}
      </div>

      {/* Main content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "30px",
          height: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              color: "white",
              marginBottom: "8px",
              letterSpacing: "-0.5px",
              textShadow: "0 2px 8px rgba(0,0,0,0.3)",
              lineHeight: 1.1,
            }}
          >
            Transformamos Ideas
          </div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              color: "white",
              marginBottom: "15px",
              letterSpacing: "-0.5px",
              textShadow: "0 2px 8px rgba(0,0,0,0.3)",
              lineHeight: 1.1,
            }}
          >
            en Soluciones Digitales
          </div>
          <div
            style={{
              fontSize: 24,
              color: "rgba(255, 255, 255, 0.9)",
              fontWeight: 500,
              letterSpacing: "0.5px",
            }}
          >
            Llevamos tu negocio al siguiente nivel
          </div>
        </div>

        {/* Services grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
            margin: "25px 0",
          }}
        >
          {services.map((service, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
                background: "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)",
                borderRadius: "16px",
                padding: "20px 15px",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                textAlign: "center",
              }}
            >
              <span style={{ fontSize: "48px" }}>{service.icon}</span>
              <span
                style={{
                  fontSize: "24px",
                  color: "white",
                  fontWeight: 500,
                  letterSpacing: "0.2px",
                  lineHeight: 1.2,
                }}
              >
                {service.text}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div style={{ textAlign: "center" }}>
          {/* Value proposition */}
          <div
            style={{
              background: "linear-gradient(135deg, rgba(255, 105, 180, 0.15) 0%, rgba(123, 104, 238, 0.15) 100%)",
              borderRadius: "20px",
              padding: "25px",
              backdropFilter: "blur(15px)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                fontSize: "28px",
                color: "rgba(255, 255, 255, 0.95)",
                fontWeight: 500,
                lineHeight: 1.4,
                letterSpacing: "0.3px",
              }}
            >
              • Desarrollo personalizado<br/>
              • Soporte técnico especializado<br/>
              • Innovación y calidad garantizada
            </div>
          </div>

          {/* CTA */}
          <div
            style={{
              fontSize: "32px",
              fontWeight: 700,
              color: "white",
              background: "#ef3d32",
              padding: "20px 40px",
              borderRadius: "35px",
              boxShadow: "0 4px 15px rgba(239, 61, 50, 0.3)",
              letterSpacing: "0.5px",
            }}
          >
            ¡Contacta con nosotros hoy!
          </div>
        </div>
      </div>

      {/* Top accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "linear-gradient(90deg, #7B68EE 0%, #FF69B4 100%)",
        }}
      />
    </AbsoluteFill>
  );
};