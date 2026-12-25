import { GoogleGenAI } from '@google/genai';
import { mkdirSync, writeFileSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_PATH = resolve(__dirname, '../public/audio/voiceover.wav');

function parseMimeType(mimeType) {
  const [fileType, ...params] = (mimeType || '').split(';').map((s) => s.trim());
  const [, format] = fileType.split('/');
  const options = { numChannels: 1, sampleRate: 24000, bitsPerSample: 16 };

  if (format && format.startsWith('L')) {
    const bits = parseInt(format.slice(1), 10);
    if (!isNaN(bits)) options.bitsPerSample = bits;
  }
  for (const param of params) {
    const [key, value] = param.split('=').map((s) => s.trim());
    if (key === 'rate') options.sampleRate = parseInt(value, 10);
  }
  return options;
}

function createWavHeader(dataLength, { numChannels, sampleRate, bitsPerSample }) {
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const buffer = Buffer.alloc(44);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataLength, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataLength, 40);
  return buffer;
}

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Error: Please set GEMINI_API_KEY in your environment first.');
    process.exit(1);
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { apiVersion: 'v1beta' },
  });

  const response = await ai.models.generateContentStream({
    model: 'gemini-3.8-flash-tts',
    config: {
      temperature: 1,
      responseModalities: ['audio'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Nika' },
        },
      },
    },
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: `## Transcript:
Look, CI breaks happen. <sigh> And when they hit right before you're ready to head home, digging through thousands of log lines slows everything down. <breath>

That's why we built Soigné — an autonomous, self-healing CI/CD engine for GitHub.

Whenever a build fails, Soigné catches the webhook, diagnoses the error, and streams every step live. <breath> It isolates the exact failing line, writes a surgical patch with Gemini, and tests it inside a Docker sandbox before it ever opens a PR.

You get clean, verified pull requests across JavaScript, TypeScript, Python, and Go. <breath> Just bring your own Gemini key, customize your sandbox test commands, and track every token with full transparency.

Soigné. Available now as open source, deploying soon. Ship faster — without the late-night CI fixes.`,
          },
        ],
      },
    ],
  });

  const pcmChunks = [];
  let mimeOptions = { numChannels: 1, sampleRate: 24000, bitsPerSample: 16 };

  for await (const chunk of response) {
    const part = chunk.candidates?.[0]?.content?.parts?.[0];
    if (part?.inlineData?.data) {
      mimeOptions = parseMimeType(part.inlineData.mimeType);
      pcmChunks.push(Buffer.from(part.inlineData.data, 'base64'));
    }
  }

  const combinedPcm = Buffer.concat(pcmChunks);
  const wavHeader = createWavHeader(combinedPcm.length, mimeOptions);
  const finalWav = Buffer.concat([wavHeader, combinedPcm]);

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, finalWav);
  console.log(`Saved combined voiceover to ${OUT_PATH} (${(finalWav.length / 1024).toFixed(1)} KB)`);
}

main();
