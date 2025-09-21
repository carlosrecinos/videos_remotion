import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';

const execAsync = promisify(exec);

/**
 * Ollama-based TTS using local models
 * Options:
 * 1. Use Ollama + Piper TTS (fast, lightweight)
 * 2. Use Ollama + Coqui TTS (better quality)
 * 3. Use macOS 'say' command (simplest, Mac only)
 * 4. Use espeak-ng (cross-platform, robotic)
 */

export interface TTSOptions {
  method: 'piper' | 'coqui' | 'macos-say' | 'espeak' | 'edge-tts';
  voice?: string;
  speed?: number;
  language?: string;
}

// Option 1: macOS native 'say' command (FREE, instant, Mac only)
export async function generateWithMacSay(
  text: string,
  outputPath: string,
  voice: string = 'Daniel' // British voice, or 'Samantha' for American
): Promise<void> {
  const tempAiff = outputPath.replace('.mp3', '.aiff');

  // Generate AIFF file with macOS say
  await execAsync(`say -v ${voice} -o "${tempAiff}" "${text}"`);

  // Convert to MP3 using ffmpeg
  await execAsync(`ffmpeg -i "${tempAiff}" -acodec mp3 -ab 192k "${outputPath}" -y`);

  // Clean up temp file
  fs.unlinkSync(tempAiff);

  console.log(`✅ Generated audio with macOS 'say' voice: ${voice}`);
}

// Option 2: Edge TTS (FREE, high quality, Microsoft voices)
export async function generateWithEdgeTTS(
  text: string,
  outputPath: string,
  voice: string = 'es-SV-RodrigoNeural' // Salvadoran Spanish voice
): Promise<void> {
  // First install: pip install edge-tts
  const command = `edge-tts --voice "${voice}" --text "${text}" --write-media "${outputPath}"`;

  await execAsync(command);
  console.log(`✅ Generated audio with Edge TTS voice: ${voice}`);
}

// Option 3: Piper TTS (FREE, fast, runs locally)
export async function generateWithPiper(
  text: string,
  outputPath: string,
  modelPath: string = '~/piper-models/es_ES-davefx-medium.onnx'
): Promise<void> {
  // First install: brew install piper-tts
  // Download models from: https://github.com/rhasspy/piper/releases

  const tempWav = outputPath.replace('.mp3', '.wav');

  // Generate WAV with Piper
  await execAsync(`echo "${text}" | piper --model ${modelPath} --output_file "${tempWav}"`);

  // Convert to MP3
  await execAsync(`ffmpeg -i "${tempWav}" -acodec mp3 -ab 192k "${outputPath}" -y`);

  // Clean up
  fs.unlinkSync(tempWav);

  console.log(`✅ Generated audio with Piper TTS`);
}

// Option 4: Coqui TTS (FREE, best quality, slower)
export async function generateWithCoqui(
  text: string,
  outputPath: string,
  model: string = 'tts_models/es/css10/vits'
): Promise<void> {
  // First install: pip install TTS

  const command = `tts --text "${text}" --model_name "${model}" --out_path "${outputPath}"`;

  await execAsync(command);
  console.log(`✅ Generated audio with Coqui TTS model: ${model}`);
}

// Option 5: espeak-ng (FREE, robotic but works everywhere)
export async function generateWithEspeak(
  text: string,
  outputPath: string,
  voice: string = 'spanish-latin-america'
): Promise<void> {
  // First install: brew install espeak-ng (Mac) or apt-get install espeak-ng (Linux)

  const tempWav = outputPath.replace('.mp3', '.wav');

  // Generate WAV with espeak
  await execAsync(`espeak-ng -v ${voice} -w "${tempWav}" "${text}"`);

  // Convert to MP3
  await execAsync(`ffmpeg -i "${tempWav}" -acodec mp3 -ab 192k "${outputPath}" -y`);

  // Clean up
  fs.unlinkSync(tempWav);

  console.log(`✅ Generated audio with espeak-ng`);
}

// Main TTS function that selects the best available method
export async function generateTTS(
  text: string,
  outputPath: string,
  options: TTSOptions = { method: 'edge-tts' }
): Promise<{ audioFile: string; duration: number }> {
  // Ensure output directory exists
  const outputDir = path.dirname(outputPath);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  try {
    switch (options.method) {
      case 'macos-say':
        await generateWithMacSay(text, outputPath, options.voice || 'Daniel');
        break;

      case 'edge-tts':
        await generateWithEdgeTTS(text, outputPath, options.voice || 'es-SV-RodrigoNeural');
        break;

      case 'piper':
        await generateWithPiper(text, outputPath);
        break;

      case 'coqui':
        await generateWithCoqui(text, outputPath);
        break;

      case 'espeak':
        await generateWithEspeak(text, outputPath, options.voice || 'spanish-latin-america');
        break;
    }

    // Get audio duration using ffprobe
    const { stdout } = await execAsync(
      `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${outputPath}"`
    );
    const duration = parseFloat(stdout.trim());

    return {
      audioFile: outputPath,
      duration,
    };
  } catch (error) {
    console.error('TTS generation failed:', error);
    throw error;
  }
}

// Helper to estimate word timings (simple approach)
export function estimateWordTimings(
  text: string,
  startTime: number,
  duration: number
): Array<{ word: string; start: number; end: number }> {
  const words = text.split(' ');
  const avgWordDuration = duration / words.length;

  return words.map((word, i) => ({
    word,
    start: startTime + (i * avgWordDuration),
    end: startTime + ((i + 1) * avgWordDuration),
  }));
}

// Available voices for different TTS engines
export const VOICES = {
  macOS: [
    'Daniel', // British English
    'Samantha', // American English
    'Diego', // Spanish (Spain)
    'Juan', // Spanish (Mexico)
    'Monica', // Spanish (Mexico)
  ],
  edgeTTS: [
    'es-SV-RodrigoNeural', // Salvadoran Spanish (Male)
    'es-SV-LorenaNeural', // Salvadoran Spanish (Female)
    'es-MX-JorgeNeural', // Mexican Spanish (Male)
    'es-MX-DaliaNeural', // Mexican Spanish (Female)
    'es-ES-AlvaroNeural', // Spain Spanish (Male)
    'es-ES-ElviraNeural', // Spain Spanish (Female)
  ],
  piper: [
    'es_ES-davefx-medium',
    'es_ES-sharvard-medium',
    'es_MX-claude-high',
  ],
  coqui: [
    'tts_models/es/css10/vits',
    'tts_models/es/mai/tacotron2-DDC',
  ],
};