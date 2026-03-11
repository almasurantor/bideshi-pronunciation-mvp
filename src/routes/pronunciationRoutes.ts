import { Router } from "express";
import multer from "multer";
import path from "path";
import { z } from "zod";
import { config } from "../config";
import { pronunciationCheck, pronunciationScore } from "../controllers/pronunciationController";

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, path.join(process.cwd(), "uploads", "temp")),
    filename: (_req, file, cb) =>
      cb(null, `pronunciation-${Date.now()}-${Math.random().toString(36).slice(2)}${path.extname(file.originalname) || ".wav"}`),
  }),
  limits: { fileSize: config.pronunciation.maxAudioSizeBytes },
  fileFilter: (_req, file, cb) => {
    const allowed = config.pronunciation.allowedMimeTypes as readonly string[];
    const ok = allowed.includes(file.mimetype) || file.mimetype === "application/octet-stream";
    if (ok) cb(null, true);
    else cb(new Error("Invalid file type. Allowed: wav, mp3, webm."));
  },
});

const bodySchema = z.object({
  expectedWord: z.string().min(1, "expectedWord is required").max(200),
});

const router = Router();

router.post("/check", upload.single("audio"), (req, res, next) => {
  const parsed = bodySchema.safeParse({
    expectedWord: req.body?.expectedWord,
  });
  if (!parsed.success) {
    res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }
  req.body.expectedWord = parsed.data.expectedWord;
  pronunciationCheck(req, res, next);
});

const scoreBodySchema = z.object({
  expectedWord: z.string().min(1).max(200),
  transcription: z.string().max(2000),
});

router.post("/score", (req, res, next) => {
  const parsed = scoreBodySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }
  req.body = parsed.data;
  pronunciationScore(req, res, next);
});

export default router;
