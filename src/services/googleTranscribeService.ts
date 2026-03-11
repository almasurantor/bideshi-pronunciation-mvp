/**
 * Speech-to-text via Google Cloud Speech-to-Text API.
 * Supports Bangla (bn-BD). Handles WAV and WebM (browser uploads).
 */

import { SpeechClient } from "@google-cloud/speech";
import * as fs from "fs";
import path from "path";
import { config } from "../config";

// Uses GOOGLE_APPLICATION_CREDENTIALS env var (set in .env) for auth
const client = new SpeechClient();

const BANGLA = "bn-BD";

type Encoding = "LINEAR16" | "WEBM_OPUS" | "MP3";

function getEncodingAndRate(filePath: string): { encoding: Encoding; sampleRateHertz: number } {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".webm") return { encoding: "WEBM_OPUS", sampleRateHertz: 48000 };
  if (ext === ".mp3") return { encoding: "MP3", sampleRateHertz: 16000 };
  return { encoding: "LINEAR16", sampleRateHertz: 16000 };
}

export async function transcribeAudio(filePath: string): Promise<string> {
  if (!config.google.applicationCredentials) {
    throw new Error(
      "GOOGLE_APPLICATION_CREDENTIALS is not set. Set it to the path of your Google service account JSON file."
    );
  }

  const { encoding, sampleRateHertz } = getEncodingAndRate(filePath);
  const audioBytes = fs.readFileSync(filePath);

  const [response] = await client.recognize({
    config: {
      encoding,
      sampleRateHertz,
      languageCode: BANGLA,
    },
    audio: {
      content: audioBytes,
    },
  });

  const transcript =
    response.results
      ?.map((r) => r.alternatives?.[0]?.transcript)
      .filter(Boolean)
      .join(" ")
      .trim() ?? "";

  return transcript;
}
