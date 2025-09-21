# TikTok Video Automation with Remotion

## Overview

This system creates viral TikTok videos automatically using:
- **AI Story Generation** (Claude/GPT)
- **Text-to-Speech** (ElevenLabs/Google TTS)
- **Automated Subtitles** with word-by-word highlighting
- **Ken Burns effect** on images
- **Background music**
- **Auto-upload** to TikTok

## Workflow

1. **You provide**: Topic/prompt + folder of images
2. **Claude generates**: Story script with scene descriptions
3. **TTS creates**: Narration with word timings
4. **Remotion renders**: Professional TikTok video
5. **Auto-uploads**: Direct to TikTok with caption

## Setup

### 1. Add your images
Place your image collection in `public/images/stories/`:
```bash
public/images/stories/
├── scene1.jpg
├── scene2.jpg
├── scene3.jpg
└── ...
```

### 2. Configure API keys
Create `.env` file:
```env
ANTHROPIC_API_KEY=your_claude_api_key
ELEVENLABS_API_KEY=your_tts_api_key
TIKTOK_ACCESS_TOKEN=your_tiktok_token (optional)
AUTO_UPLOAD=false
SKIP_AUDIO=true  # Set to true to skip audio generation (add later)
```

### 3. Install dependencies
```bash
npm install @anthropic-ai/sdk elevenlabs-api
```

## Usage

### Manual (via Remotion Studio)
```bash
npm run dev
# Select "TikTokStory" from sidebar
# Adjust props and preview
```

### Automated (via CLI)
```bash
# Generate a motivational story
node src/scripts/generateTikTok.ts "How to become successful" motivational

# Generate WITHOUT audio (add later)
SKIP_AUDIO=true node src/scripts/generateTikTok.ts "The haunted phone" horror

# Generate and auto-upload
AUTO_UPLOAD=true node src/scripts/generateTikTok.ts "Amazing facts" educational

# Skip both audio and background music (add in post-production)
SKIP_AUDIO=true node src/scripts/generateTikTok.ts "Success tips" motivational
```

### Programmatic API
```typescript
import { generateTikTokVideo } from './src/scripts/generateTikTok';

const result = await generateTikTokVideo({
  topic: "The secret to happiness",
  style: "motivational",
  imageFolder: "public/images/stories",
  outputPath: "out/my-tiktok.mp4"
});

console.log(result.caption); // Generated TikTok caption with hashtags
```

## Components

### `TikTokStoryVideo.tsx`
Main video component with:
- Animated subtitles with word highlighting
- Ken Burns image effects
- Progress bar
- TikTok-style UI

### `storyGenerator.ts`
AI integration service:
- Claude/GPT story generation
- Image-to-scene matching
- TTS integration
- Word timing extraction

### `generateTikTok.ts`
Automation script:
- Full pipeline orchestration
- Caption generation
- TikTok upload (when configured)

## Customization

### Subtitle styles
Edit `TikTokStoryVideo.tsx`:
```typescript
// Change subtitle colors
color: isActive ? '#FFE500' : '#FFFFFF', // Yellow when speaking
textShadow: isActive ? '0 0 20px rgba(255, 229, 0, 0.8)' : '2px 2px 4px rgba(0,0,0,0.8)',
```

### Story styles
Available in `storyGenerator.ts`:
- `horror` - Dark, suspenseful stories
- `funny` - Comedy skits
- `educational` - Learning content
- `motivational` - Inspirational content
- `romance` - Love stories

### Video duration
Default is 60 seconds. Adjust in `generateTikTok.ts`:
```typescript
duration: 30, // 30 second video
```

## Example Story Format

The AI generates stories in this structure:
```json
{
  "title": "The Secret Nobody Tells You",
  "segments": [
    {
      "text": "What if everything you knew was wrong?",
      "image": "mystery.jpg",
      "startTime": 0,
      "duration": 4,
      "words": [
        { "word": "What", "start": 0, "end": 0.3 },
        { "word": "if", "start": 0.3, "end": 0.5 },
        // ...
      ]
    }
  ]
}
```

## Tips for Viral Content

1. **Hook in first 3 seconds** - Critical for retention
2. **Use trending topics** - Check TikTok discover page
3. **Optimize for mobile** - Test on phone screen
4. **Add captions** - 85% watch without sound
5. **End with CTA** - "Follow for part 2"

## Troubleshooting

### No audio
- Check TTS API credentials
- Verify audio files in `public/audio/`

### Wrong timing
- Ensure TTS returns accurate word timestamps
- Adjust `wordDuration` calculation

### Upload fails
- TikTok API has limited access
- Consider using Puppeteer for automation

## Future Enhancements

- [ ] Voice cloning for consistent narrator
- [ ] Auto-generate trending hashtags
- [ ] A/B testing different hooks
- [ ] Analytics integration
- [ ] Multiple platform support (Reels, Shorts)