'use server';
/**
 * @fileOverview A Genkit flow for converting text to natural-sounding speech.
 *
 * - readAloud - A function that handles the text-to-speech conversion process.
 * - ReadAloudInput - The input type for the readAloud function.
 * - ReadAloudOutput - The return type for the readAloud function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import wav from 'wav';
import { Buffer } from 'buffer';

const ReadAloudInputSchema = z.object({
  text: z.string().describe('The text paragraph to convert to speech.'),
});
export type ReadAloudInput = z.infer<typeof ReadAloudInputSchema>;

const ReadAloudOutputSchema = z.object({
  audioDataUri: z.string().describe('The generated audio in WAV format as a data URI.'),
});
export type ReadAloudOutput = z.infer<typeof ReadAloudOutputSchema>;

/**
 * Converts a given text paragraph into natural-sounding speech audio.
 * The audio is returned as a WAV data URI.
 * @param input - An object containing the text to be read aloud.
 * @returns An object containing the generated audio as a WAV data URI.
 */
export async function readAloud(input: ReadAloudInput): Promise<ReadAloudOutput> {
  return naturalArticleReadAloudFlow(input);
}

const naturalArticleReadAloudFlow = ai.defineFlow(
  {
    name: 'naturalArticleReadAloudFlow',
    inputSchema: ReadAloudInputSchema,
    outputSchema: ReadAloudOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' }, // Using 'Algenib' for natural voice
          },
        },
      },
      prompt: input.text,
    });

    if (!media) {
      throw new Error('No audio media returned from Text-to-Speech model.');
    }

    // Extract the base64 encoded PCM data from the data URI
    // The media.url typically looks like 'data:audio/x-pcm;base64,<encoded_data>'
    const base64Audio = media.url.substring(media.url.indexOf(',') + 1);
    const audioBuffer = Buffer.from(base64Audio, 'base64');

    // Convert the PCM audio buffer to WAV format
    const wavBase64 = await toWav(audioBuffer);

    return {
      audioDataUri: 'data:audio/wav;base64,' + wavBase64,
    };
  }
);

/**
 * Helper function to convert raw PCM audio data (Buffer) into a WAV format Base64 string.
 * This is necessary because the TTS model often returns raw PCM, but browsers prefer WAV for data URIs.
 * @param pcmData - The raw PCM audio data as a Buffer.
 * @param channels - Number of audio channels (default: 1).
 * @param rate - Sample rate in Hz (default: 24000).
 * @param sampleWidth - Sample width in bytes (default: 2 for 16-bit).
 * @returns A Promise that resolves with the Base64 encoded WAV audio string.
 */
async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs: Buffer[] = [];
    writer.on('error', reject);
    writer.on('data', function (d: Buffer) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
