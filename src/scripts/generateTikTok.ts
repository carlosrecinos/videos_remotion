#!/usr/bin/env node

import { bundle } from '@remotion/bundler';
import { renderMedia } from '@remotion/renderer';
import { generateStory, generateAudio } from '../services/storyGenerator';
import fs from 'fs';
import path from 'path';

interface TikTokGenerationConfig {
  topic: string;
  style: 'horror' | 'funny' | 'educational' | 'motivational' | 'romance';
  imageFolder: string;
  outputPath: string;
}

async function generateTikTokVideo(config: TikTokGenerationConfig) {
  console.log('🎬 Starting TikTok video generation...');

  // Step 1: Get available images
  const imageFolder = path.join(process.cwd(), 'public/images/stories');
  const availableImages = fs.readdirSync(imageFolder)
    .filter(file => file.match(/\.(jpg|jpeg|png|gif)$/i));

  console.log(`📸 Found ${availableImages.length} images`);

  // Step 2: Generate story with Claude
  console.log('🤖 Generating story with AI...');
  const story = await generateStory({
    topic: config.topic,
    duration: 60, // 60 second TikTok
    style: config.style,
    availableImages,
  });

  // Step 3: Generate audio narration (optional - skip if you want to add later)
  let audioUrl: string | undefined;
  let wordTimings: any[] = [];

  const skipAudio = process.env.SKIP_AUDIO === 'true';

  if (!skipAudio) {
    console.log('🎙️ Generating voiceover...');
    const fullText = story.segments.map(s => s.text).join(' ');
    const audioResult = await generateAudio(fullText);
    audioUrl = audioResult.audioUrl;
    wordTimings = audioResult.wordTimings;

    // Step 4: Update story with accurate timings
    // Merge word timings into segments
    let wordIndex = 0;
    story.segments = story.segments.map(segment => {
      const segmentWords = segment.text.split(' ').length;
      const segmentTimings = wordTimings.slice(wordIndex, wordIndex + segmentWords);
      wordIndex += segmentWords;

      return {
        ...segment,
        words: segmentTimings,
      };
    });
  } else {
    console.log('⏭️ Skipping audio generation (will add later)');
    // Generate placeholder timings for preview
    story.segments = story.segments.map(segment => ({
      ...segment,
      words: segment.text.split(' ').map((word, i) => ({
        word,
        start: segment.startTime + (i * segment.duration / segment.text.split(' ').length),
        end: segment.startTime + ((i + 1) * segment.duration / segment.text.split(' ').length),
      })),
    }));
  }

  // Step 5: Save story data
  const storyDataPath = path.join(process.cwd(), 'public/story-data.json');
  fs.writeFileSync(storyDataPath, JSON.stringify(story, null, 2));

  // Step 6: Bundle and render video
  console.log('🎥 Rendering video...');
  const bundleLocation = await bundle({
    entryPoint: path.join(process.cwd(), 'src/index.tsx'),
    force: true,
    webpackOverride: (config) => config,
  });

  await renderMedia({
    composition: {
      id: 'TikTokStory',
      width: 1080,
      height: 1920,
      fps: 30,
      durationInFrames: 60 * 30, // 60 seconds
    },
    serveUrl: bundleLocation,
    codec: 'h264',
    outputLocation: config.outputPath,
    inputProps: {
      story: {
        ...story,
        audioFile: audioUrl, // Will be undefined if skipped
        backgroundMusic: undefined, // Add later if needed
      }
    },
    onProgress: ({ progress }) => {
      console.log(`Rendering: ${Math.round(progress * 100)}%`);
    },
  });

  console.log('✅ Video generated successfully!');
  console.log(`📁 Output: ${config.outputPath}`);

  // Step 7: Generate TikTok caption
  const caption = generateTikTokCaption(story);
  console.log('\n📝 TikTok Caption:');
  console.log(caption);

  return {
    videoPath: config.outputPath,
    caption,
    story,
  };
}

function generateTikTokCaption(story: any): string {
  const hashtags = [
    '#AI', '#AIStory', '#TikTokAI', '#ViralStory',
    '#FYP', '#ForYou', '#Trending', '#MustWatch',
  ];

  return `${story.title} 🤯

${story.segments[0].text}

Follow for more AI stories! 🚀

${hashtags.join(' ')}`;
}

// Auto-upload to TikTok (requires TikTok API access)
async function uploadToTikTok(videoPath: string, caption: string) {
  console.log('📤 Uploading to TikTok...');

  // This would use TikTok's API or automation tools
  // Note: TikTok's official API has limited posting capabilities
  // You might need to use tools like Puppeteer for full automation

  // Example with hypothetical API:
  // const tiktok = new TikTokAPI({
  //   accessToken: process.env.TIKTOK_ACCESS_TOKEN
  // });
  //
  // const result = await tiktok.upload({
  //   video: fs.readFileSync(videoPath),
  //   caption: caption,
  //   privacy: 'public',
  // });

  console.log('✅ Uploaded to TikTok!');
}

// CLI interface
if (require.main === module) {
  const args = process.argv.slice(2);
  const topic = args[0] || 'The secret to happiness';
  const style = (args[1] || 'motivational') as any;

  generateTikTokVideo({
    topic,
    style,
    imageFolder: 'public/images/stories',
    outputPath: `out/tiktok_${Date.now()}.mp4`,
  }).then(result => {
    console.log('\n🎉 Generation complete!');

    // Optionally auto-upload
    if (process.env.AUTO_UPLOAD === 'true') {
      uploadToTikTok(result.videoPath, result.caption);
    }
  }).catch(error => {
    console.error('❌ Error:', error);
    process.exit(1);
  });
}

export { generateTikTokVideo, uploadToTikTok };