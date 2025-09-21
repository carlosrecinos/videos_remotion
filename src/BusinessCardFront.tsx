import React from "react";
import {
  AbsoluteFill,
  Img,
  staticFile,
} from "remotion";

export const BusinessCardFront: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #1a1b5e 0%, #2d2e7f 100%)",
        fontFamily: '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, "Helvetica Neue", sans-serif',
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle geometric pattern */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.1,
          background: `
            radial-gradient(circle at 20% 20%, rgba(255,255,255,0.1) 1px, transparent 1px),
            radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px",
        }}
      />

      {/* Main content container */}
      <div
        style={{
          display: "flex",
          padding: "30px",
          height: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Left side - Logo and company */}
        <div
          style={{
            flex: "1",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-start",
            paddingRight: "20px",
          }}
        >
          {/* Logo */}
          <div
            style={{
              marginBottom: "20px",
              filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.3))",
            }}
          >
            <Img
              src={staticFile("images/chalatech_logo_white.svg")}
              style={{
                width: 120,
                height: 120,
              }}
            />
          </div>

          {/* Company name */}
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              color: "white",
              letterSpacing: "-1px",
              textShadow: "0 2px 8px rgba(0,0,0,0.3)",
            }}
          >
            Chalatech
          </div>

          {/* Tagline */}
          <div
            style={{
              fontSize: 28,
              fontWeight: 500,
              color: "rgba(255, 255, 255, 0.9)",
              letterSpacing: "0.5px",
              marginTop: "8px",
            }}
          >
            Soluciones Digitales
          </div>
        </div>

        {/* Right side - Contact info */}
        <div
          style={{
            flex: "1",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "flex-end",
            textAlign: "right",
            paddingLeft: "20px",
          }}
        >
          {/* Name */}
          <div
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: "white",
              marginBottom: "20px",
              letterSpacing: "0.3px",
            }}
          >
            Carlos Recinos
          </div>

          {/* Contact details */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              fontSize: 32,
              color: "rgba(255, 255, 255, 0.9)",
              fontWeight: 500,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: "12px",
              }}
            >
              <span>carlos@chalatech.com</span>
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z"
                  stroke="rgba(255, 255, 255, 0.7)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polyline
                  points="22,6 12,13 2,6"
                  stroke="rgba(255, 255, 255, 0.7)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: "12px",
              }}
            >
              <span>+503 6315-3522</span>
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1468 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.271 2.11999 4.18C2.095 3.90347 2.12787 3.62476 2.21649 3.36162C2.30512 3.09849 2.44756 2.85669 2.63476 2.65162C2.82196 2.44655 3.0498 2.28271 3.30379 2.17052C3.55777 2.05833 3.83233 2.00026 4.10999 2H7.10999C7.59344 1.99522 8.06544 2.16708 8.43178 2.48353C8.79812 2.79999 9.03 3.23945 9.08999 3.72C9.20022 4.68007 9.40672 5.62273 9.70999 6.53C9.83753 6.88792 9.86718 7.27691 9.79622 7.65088C9.72525 8.02485 9.55618 8.36811 9.30999 8.64L8.08999 9.86C9.51355 12.3135 11.6865 14.4865 14.14 15.91L15.36 14.69C15.6319 14.4438 15.9751 14.2747 16.3491 14.2038C16.7231 14.1328 17.1121 14.1625 17.47 14.29C18.3773 14.5933 19.3199 14.7998 20.28 14.91C20.7658 14.9698 21.2094 15.2049 21.5265 15.5775C21.8437 15.9501 22.0122 16.4297 22 16.92Z"
                  stroke="rgba(255, 255, 255, 0.7)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: "12px",
              }}
            >
              <span>chalatech.com</span>
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle 
                  cx="12" 
                  cy="12" 
                  r="10" 
                  stroke="rgba(255, 255, 255, 0.7)" 
                  strokeWidth="1.5"
                />
                <path 
                  d="M2 12h20" 
                  stroke="rgba(255, 255, 255, 0.7)" 
                  strokeWidth="1.5"
                />
                <path 
                  d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" 
                  stroke="rgba(255, 255, 255, 0.7)" 
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "linear-gradient(90deg, #FF69B4 0%, #7B68EE 100%)",
        }}
      />
    </AbsoluteFill>
  );
};