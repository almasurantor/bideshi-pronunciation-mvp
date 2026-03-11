import app from "./app";
import { config } from "./config";

app.listen(config.port, () => {
  console.log(`Bideshi Voice Accuracy API listening on http://localhost:${config.port}`);
  if (!config.google.applicationCredentials) {
    console.warn("GOOGLE_APPLICATION_CREDENTIALS is not set. Transcription will fail.");
  }
});
