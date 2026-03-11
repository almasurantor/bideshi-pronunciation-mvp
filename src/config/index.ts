/**
 * Application configuration.
 * Centralizes env and tunable values for pronunciation scoring.
 */
import path from "path";
import { config as loadEnv } from "dotenv";

// Load .env from project root (same folder as package.json)
const projectRoot = path.join(__dirname, "..", "..");
loadEnv({ path: path.join(projectRoot, ".env") });

export const config = {
  port: parseInt(process.env.PORT ?? "3000", 10),
  nodeEnv: process.env.NODE_ENV ?? "development",

  /** Google Cloud Speech-to-Text (service account JSON path) */
  google: {
    applicationCredentials: process.env.GOOGLE_APPLICATION_CREDENTIALS ?? "",
  },

  /** Pronunciation scoring thresholds (0–100) */
  pronunciation: {
    /** Score >= this value is considered "passed" */
    passThreshold: parseInt(process.env.PRONUNCIATION_PASS_THRESHOLD ?? "75", 10),
    /** Max allowed audio file size in bytes (5MB) */
    maxAudioSizeBytes: parseInt(process.env.MAX_AUDIO_SIZE_BYTES ?? "5242880", 10),
    /** Allowed MIME types for upload */
    allowedMimeTypes: ["audio/wav", "audio/wave", "audio/x-wav", "audio/mpeg", "audio/mp3", "audio/webm"],
  },

  /** Rate limiting: max requests per window per IP */
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS ?? "60000", 10),
    max: parseInt(process.env.RATE_LIMIT_MAX ?? "30", 10),
  },
} as const;
