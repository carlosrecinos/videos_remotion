# FREE Text-to-Speech Setup Guide

## Quickest Options (Ranked by ease of setup)

### 1. 🍎 macOS Say (Mac only, instant)
**Cost:** FREE (built-in)
**Quality:** Good
**Setup:** None needed!

```bash
# Already installed on Mac, just run:
npx ts-node src/scripts/generateVoiceover.ts
```

### 2. 🌐 Edge TTS (Best free option)
**Cost:** FREE (Microsoft voices)
**Quality:** Excellent (neural voices)
**Setup:** 1 minute

```bash
# Install Edge TTS
pip install edge-tts

# Generate voiceover
npx ts-node src/scripts/generateVoiceover.ts

# Test different voices
npx ts-node src/scripts/generateVoiceover.ts --test --edge
```

Available Salvadoran Spanish voices:
- `es-SV-LorenaNeural` (Female)
- `es-SV-RodrigoNeural` (Male)

### 3. 🤖 espeak-ng (Cross-platform, robotic)
**Cost:** FREE
**Quality:** Robotic but clear
**Setup:** 30 seconds

```bash
# Mac
brew install espeak-ng

# Linux
sudo apt-get install espeak-ng

# Generate
npx ts-node src/scripts/generateVoiceover.ts
```

### 4. 🎵 Piper TTS (Local neural TTS)
**Cost:** FREE
**Quality:** Very good
**Setup:** 5 minutes

```bash
# Install Piper
brew install piper-tts

# Download Spanish model
cd ~
mkdir piper-models
cd piper-models
wget https://github.com/rhasspy/piper/releases/download/v1.2.0/es_ES-davefx-medium.onnx
wget https://github.com/rhasspy/piper/releases/download/v1.2.0/es_ES-davefx-medium.onnx.json

# Generate
npx ts-node src/scripts/generateVoiceover.ts
```

### 5. 🐍 Coqui TTS (Best quality, slower)
**Cost:** FREE
**Quality:** Excellent
**Setup:** 10 minutes

```bash
# Install Coqui TTS
pip install TTS

# List available models
tts --list_models

# Generate
npx ts-node src/scripts/generateVoiceover.ts
```

## Quick Start (Easiest Path)

1. **Install Edge TTS (recommended):**
```bash
pip install edge-tts
```

2. **Generate Catedral voiceover:**
```bash
npx ts-node src/scripts/generateVoiceover.ts
```

3. **Update your composition to use the audio:**
Edit `src/CatedralChalatStory.tsx`:
```typescript
audioFile: "audio/catedral_narration.mp3", // Add this line
```

4. **Preview your video:**
```bash
npm run dev
# Select "CatedralChalatStory" in sidebar
```

## Testing Different Voices

Test all available voices:
```bash
# Test Edge TTS voices
npx ts-node src/scripts/generateVoiceover.ts --test --edge

# Test macOS voices (Mac only)
npx ts-node src/scripts/generateVoiceover.ts --test --macos

# Files saved to: public/audio/voice_tests/
```

## Ollama Integration (Future)

While Ollama doesn't directly do TTS, you can use it to:
1. Generate better story scripts
2. Improve text formatting for TTS
3. Create phonetic pronunciations

Example workflow:
```bash
# Generate story with Ollama
ollama run llama2 "Create a 20 second story about Catedral Chalatenango"

# Convert to speech with Edge TTS
edge-tts --text "$(cat story.txt)" --voice "es-SV-LorenaNeural" --write-media "audio.mp3"
```

## Cost Comparison

| Method | Cost | Quality | Speed | Setup Time |
|--------|------|---------|-------|------------|
| Edge TTS | FREE | ⭐⭐⭐⭐⭐ | Fast | 1 min |
| macOS Say | FREE | ⭐⭐⭐⭐ | Instant | 0 min |
| Piper | FREE | ⭐⭐⭐⭐ | Fast | 5 min |
| Coqui | FREE | ⭐⭐⭐⭐⭐ | Slow | 10 min |
| espeak | FREE | ⭐⭐ | Instant | 30 sec |
| ElevenLabs | $5/mo | ⭐⭐⭐⭐⭐ | Fast | 5 min |
| Google TTS | $4/1M chars | ⭐⭐⭐⭐⭐ | Fast | 10 min |

## Troubleshooting

### ffmpeg not found
```bash
brew install ffmpeg
```

### pip not found
```bash
# Mac
brew install python3

# Linux
sudo apt-get install python3-pip
```

### Permission denied
```bash
chmod +x src/scripts/generateVoiceover.ts
```