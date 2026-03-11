import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import rateLimit from "express-rate-limit";
import { config } from "./config";
import { loggingMiddleware, errorHandler } from "./middleware";
import routes from "./routes";

const app = express();

// Ensure temp upload dir exists (do not store audio permanently)
const tempDir = path.join(process.cwd(), "uploads", "temp");
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

app.use(cors());
app.use(express.json());
app.use(loggingMiddleware);

app.use(
  rateLimit({
    windowMs: config.rateLimit.windowMs,
    max: config.rateLimit.max,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.use("/api", routes);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "bideshi-voice-accuracy" });
});

app.use(errorHandler);

export default app;
