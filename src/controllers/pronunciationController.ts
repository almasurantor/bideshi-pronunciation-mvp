/**
 * Handles POST /api/pronunciation/check: multipart audio + expectedWord.
 * Saves temp file, delegates to service, deletes temp file, returns JSON.
 */

import { Request, Response, NextFunction } from "express";
import * as fs from "fs";
import { checkPronunciation, scoreOnly } from "../services/pronunciationService";

export async function pronunciationCheck(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const file = req.file;
  const expectedWord = req.body?.expectedWord;

  if (!file?.path) {
    res.status(400).json({
      error: "Missing audio file",
      message: "Please upload an audio file (wav or mp3).",
    });
    return;
  }

  if (!expectedWord || typeof expectedWord !== "string") {
    res.status(400).json({
      error: "Missing expectedWord",
      message: "Please provide expectedWord (Bangla word) in the request body.",
    });
    return;
  }

  let tempPath: string | null = file.path;

  try {
    const result = await checkPronunciation(tempPath, expectedWord.trim());
    res.json(result);
  } catch (err) {
    next(err);
  } finally {
    if (tempPath && fs.existsSync(tempPath)) {
      try {
        fs.unlinkSync(tempPath);
      } catch {
        // ignore cleanup errors
      }
    }
  }
}

/**
 * POST /api/pronunciation/score — body: { expectedWord, transcription }.
 * No audio, no OpenAI. Use to test scoring or with browser speech-to-text.
 */
export async function pronunciationScore(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const expectedWord = req.body?.expectedWord;
  const transcription = req.body?.transcription;

  if (!expectedWord || typeof expectedWord !== "string") {
    res.status(400).json({
      error: "Missing expectedWord",
      message: "Please provide expectedWord in the request body.",
    });
    return;
  }
  if (transcription === undefined || transcription === null) {
    res.status(400).json({
      error: "Missing transcription",
      message: "Please provide transcription (text you heard or typed) in the request body.",
    });
    return;
  }

  try {
    const result = scoreOnly(expectedWord.trim(), String(transcription).trim());
    res.json(result);
  } catch (err) {
    next(err);
  }
}
