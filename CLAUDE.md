# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Remotion-based video project for creating marketing materials for Chalatech, a digital solutions company. The project generates both animated Instagram Stories and static Facebook posts.

## Common Commands

### Development
- `npm run dev` - Launch Remotion Studio for development and preview
- `npm run build` - Bundle the project for production
- `npm run lint` - Run ESLint and TypeScript checks
- `npm run upgrade` - Upgrade Remotion to latest version

### Rendering
- `npx remotion render` - Render videos/images from command line
- `npx remotion render ChalatechStory out/story.mp4` - Render Instagram Story video
- `npx remotion render ChalatechFBPost out/fbpost.png` - Render Facebook post image

## Architecture

### Core Structure
- `src/Root.tsx` - Main entry point defining all available compositions
- `src/ChalatechStory.tsx` - Animated Instagram Story (1080x1920, 300 frames at 30fps)
- `src/ChalatechFBPost.tsx` - Static Facebook post (900x1200, single frame)
- `public/images/` - Static assets including logos and backgrounds

### Key Components
- Both video components use identical service offerings and contact information
- Shared wave animation background pattern (animated in Story, static in Post)
- Consistent branding with Chalatech logo and purple/pink gradient theme
- Professional glassmorphism design with blur effects and gradients

### Animation System
- ChalatechStory uses Remotion's `spring()` and `interpolate()` for smooth animations
- Staged reveal animations with different delay timings for each element
- Complex wave background using SVG with mathematical patterns
- Logo animations include rotation, scaling, floating, and sparkle effects

### Asset Requirements
- Logo files must be in `public/images/` directory
- Uses `chalatech_logo_white.svg` for both components
- SVG format ensures crisp rendering at all sizes

## Development Notes

### Remotion Configuration
- Video format set to JPEG in `remotion.config.ts`
- Output overwriting enabled for easier iteration
- TypeScript configuration optimized for React 19 and Remotion 4.x

### Brand Guidelines
- Primary colors: #1a1b5e (dark blue) to #2d2e7f (lighter blue) gradient
- Accent colors: #FF69B4 (pink) and #7B68EE (purple)
- CTA button: #ef3d32 (red)
- Typography: System fonts with Inter fallback
- Contact: chalatech.com, info@chalatech.com, +503 6315 3522

### Services List
1. 🌐 Sitios web
2. 📱 Apps móviles (Android & iPhone)
3. 💻 Plataformas web
4. 🧾 Facturación Electrónica
5. 🤖 Integración de Inteligencia Artificial