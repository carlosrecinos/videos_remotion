#!/usr/bin/env node

import { generateTTS, estimateWordTimings, VOICES, TTSOptions } from '../services/ollamaTTS';
import fs from 'fs';
import path from 'path';

// Catedral Chalatenango story text
const storySegments = [
  { text: "En el corazón de Chalatenango se alza majestuosa", startTime: 0, duration: 4 },
  { text: "La Catedral de San Juan Bautista", startTime: 4, duration: 3 },
  { text: "Testigo de historia desde mil ochocientos", startTime: 7, duration: 3.5 },
  { text: "Sus torres blancas tocan el cielo chalate", startTime: 10.5, duration: 3.5 },
  { text: "Un símbolo de fe y esperanza", startTime: 14, duration: 3 },
  { text: "Visita Chalatenango y conoce su historia", startTime: 17, duration: 3 },
];

async function generateCatedralVoiceover() {
  console.log('🎙️ Generating voiceover for Catedral Chalatenango story...\n');

  // Combine all text for single TTS generation
  const fullText = storySegments.map(s => s.text).join('. ');

  console.log('📝 Full text:');
  console.log(fullText);
  console.log('\n');

  // Choose TTS method based on what's available
  const methods: Array<{ method: TTSOptions['method']; name: string; voice?: string }> = [
    { method: 'edge-tts', name: 'Edge TTS (Salvadoran Spanish)', voice: 'es-SV-LorenaNeural' },
    { method: 'macos-say', name: 'macOS Say (Spanish)', voice: 'Monica' },
    { method: 'espeak', name: 'espeak-ng (Spanish)', voice: 'spanish-latin-america' },
  ];

  console.log('Available TTS methods:');
  methods.forEach((m, i) => {
    console.log(`${i + 1}. ${m.name}`);
  });

  // Try methods in order until one works
  let audioGenerated = false;
  const outputPath = path.join(process.cwd(), 'public/audio/catedral_narration.mp3');

  for (const method of methods) {
    try {
      console.log(`\n🔧 Trying ${method.name}...`);

      const result = await generateTTS(fullText, outputPath, {
        method: method.method,
        voice: method.voice,
      });

      console.log(`✅ Successfully generated audio!`);
      console.log(`📁 File: ${outputPath}`);
      console.log(`⏱️ Duration: ${result.duration.toFixed(2)} seconds`);

      audioGenerated = true;

      // Generate word timings file
      const timingsPath = path.join(process.cwd(), 'public/audio/catedral_timings.json');
      const timings = {
        totalDuration: result.duration,
        segments: storySegments.map(segment => ({
          ...segment,
          words: estimateWordTimings(segment.text, segment.startTime, segment.duration),
        })),
      };

      fs.writeFileSync(timingsPath, JSON.stringify(timings, null, 2));
      console.log(`📊 Word timings saved to: ${timingsPath}`);

      break;
    } catch (error) {
      console.log(`❌ ${method.name} failed:`, (error as Error).message);
    }
  }

  if (!audioGenerated) {
    console.error('\n❌ All TTS methods failed. Please install one of the following:');
    console.error('1. Edge TTS: pip install edge-tts');
    console.error('2. macOS Say: (built-in on Mac)');
    console.error('3. espeak-ng: brew install espeak-ng');
    process.exit(1);
  }

  console.log('\n✨ Voiceover generation complete!');
  console.log('\nTo use in your video:');
  console.log('1. The audio file has been saved to public/audio/catedral_narration.mp3');
  console.log('2. Update CatedralChalatStory.tsx to use: audioFile: "audio/catedral_narration.mp3"');
  console.log('3. Run: npm run dev');
  console.log('4. Select "CatedralChalatStory" from the sidebar to preview');
}

// Quick test function for different voices
async function testVoices() {
  const testText = "Hola, esta es una prueba de voz para Chalatenango";
  const testDir = path.join(process.cwd(), 'public/audio/voice_tests');

  if (!fs.existsSync(testDir)) {
    fs.mkdirSync(testDir, { recursive: true });
  }

  console.log('🎤 Testing different voices...\n');

  // Test Edge TTS voices
  if (process.argv.includes('--edge')) {
    console.log('Testing Edge TTS voices (Spanish):');
    for (const voice of VOICES.edgeTTS.slice(0, 4)) {
      try {
        const outputPath = path.join(testDir, `test_${voice}.mp3`);
        await generateTTS(testText, outputPath, { method: 'edge-tts', voice });
        console.log(`✅ ${voice}`);
      } catch (error) {
        console.log(`❌ ${voice}: ${(error as Error).message}`);
      }
    }
  }

  // Test macOS voices
  if (process.argv.includes('--macos')) {
    console.log('\nTesting macOS Say voices:');
    for (const voice of VOICES.macOS) {
      try {
        const outputPath = path.join(testDir, `test_macos_${voice}.mp3`);
        await generateTTS(testText, outputPath, { method: 'macos-say', voice });
        console.log(`✅ ${voice}`);
      } catch (error) {
        console.log(`❌ ${voice}: ${(error as Error).message}`);
      }
    }
  }

  console.log(`\n✨ Test files saved to: ${testDir}`);
}

// CLI interface
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.includes('--test')) {
    testVoices();
  } else {
    generateCatedralVoiceover();
  }
}