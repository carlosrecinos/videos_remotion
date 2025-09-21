import { StorySegment } from '../TikTokStoryVideo';

export interface StoryRequest {
  topic: string;
  duration: number; // in seconds
  style: 'horror' | 'funny' | 'educational' | 'motivational' | 'romance';
  availableImages: string[];
}

export interface GeneratedStory {
  title: string;
  segments: StorySegment[];
  totalDuration: number;
}

// This would connect to Claude API or OpenAI
export async function generateStory(request: StoryRequest): Promise<GeneratedStory> {
  // Example prompt for Claude API
  const prompt = `
    Create a ${request.duration} second ${request.style} TikTok story about "${request.topic}".

    Requirements:
    - Break into 3-5 second segments
    - Each segment needs engaging text (10-15 words max)
    - Select from these images: ${request.availableImages.join(', ')}
    - Make it viral-worthy with a hook in first 3 seconds
    - End with a call-to-action

    Return as JSON with this structure:
    {
      "title": "Story Title",
      "segments": [
        {
          "text": "Segment text",
          "image": "image_name.jpg",
          "duration": 5
        }
      ]
    }
  `;

  // This would be your actual API call
  // const response = await anthropic.messages.create({
  //   model: "claude-3-opus-20240229",
  //   messages: [{ role: "user", content: prompt }],
  // });

  // Mock response for example
  return {
    title: "The Secret Nobody Tells You",
    segments: [
      {
        text: "What if I told you everything you know is wrong?",
        image: request.availableImages[0],
        startTime: 0,
        duration: 4,
        words: generateWordTimings("What if I told you everything you know is wrong?", 0, 4),
      },
      {
        text: "Scientists just discovered something incredible",
        image: request.availableImages[1],
        startTime: 4,
        duration: 3,
        words: generateWordTimings("Scientists just discovered something incredible", 4, 3),
      },
      {
        text: "Your brain can literally rewire itself",
        image: request.availableImages[2],
        startTime: 7,
        duration: 3,
        words: generateWordTimings("Your brain can literally rewire itself", 7, 3),
      },
    ],
    totalDuration: 10,
  };
}

// Helper to generate word timings (would come from TTS service)
function generateWordTimings(
  text: string,
  startTime: number,
  duration: number
): Array<{ word: string; start: number; end: number }> {
  const words = text.split(' ');
  const wordDuration = duration / words.length;

  return words.map((word, i) => ({
    word,
    start: startTime + i * wordDuration,
    end: startTime + (i + 1) * wordDuration,
  }));
}

// Text-to-Speech integration
export async function generateAudio(text: string): Promise<{
  audioUrl: string;
  wordTimings: Array<{ word: string; start: number; end: number }>;
}> {
  // This would call ElevenLabs or Google TTS
  // const audio = await elevenLabs.textToSpeech({
  //   text,
  //   voice_id: "viral_tiktok_voice",
  //   model_id: "eleven_turbo_v2",
  // });

  return {
    audioUrl: "/audio/generated_narration.mp3",
    wordTimings: [], // Would come from TTS service
  };
}

// Image selection based on story context
export function selectBestImage(
  sceneDescription: string,
  availableImages: string[]
): string {
  // This could use embeddings to match scene to image
  // For now, random selection
  return availableImages[Math.floor(Math.random() * availableImages.length)];
}