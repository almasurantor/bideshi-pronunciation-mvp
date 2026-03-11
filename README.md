# Bideshi — Bangla Voice Accuracy Backend MVP

Backend service for the Bideshi learning platform: pronunciation feedback using speech-to-text and text similarity (Google Cloud Speech-to-Text + Levenshtein).

## Tech stack

- **Backend:** Node.js, Express, TypeScript
- **Speech-to-text:** Google Cloud Speech-to-Text API (Bangla)
- **Scoring:** Levenshtein distance, configurable threshold
- **Validation:** Zod; file type and size checks

## Project structure

```
/src
  /config       — env and tunables
  /controllers  — request handlers
  /services     — Google transcribe, pronunciation orchestration
  /utils        — normalizeBanglaText, calculatePronunciationScore
  /routes       — API routes
  /middleware   — logging, error handler, rate limit
  app.ts
  server.ts
/frontend       — minimal React UI (Record → send → show result)
```

## Google Cloud setup

1. **Create a Google Cloud project** (or use an existing one).

2. **Enable Speech-to-Text API**
   - In [Google Cloud Console](https://console.cloud.google.com/) go to **APIs & Services** → **Library**.
   - Search for **Speech-to-Text API** and enable it.

3. **Create a service account**
   - Go to **APIs & Services** → **Credentials** → **Create credentials** → **Service account**.
   - Give it a name (e.g. `bideshi-speech`), create, then skip optional steps (or add roles if you prefer).
   - Open the new service account → **Keys** → **Add key** → **Create new key** → **JSON**.
   - Download the JSON file and put it somewhere safe (e.g. `./keys/google-speech.json` in the project, and add `keys/` to `.gitignore`).

4. **Set the env variable**
   - In `.env` set the **absolute or relative path** to that JSON file:
   ```bash
   GOOGLE_APPLICATION_CREDENTIALS=./keys/google-speech.json
   ```

## Setup

1. **Clone and install**

   ```bash
   cd Bideshi
   npm install
   cd frontend && npm install && cd ..
   ```

2. **Environment**

   Copy `.env.example` to `.env` and set your Google credentials path:

   ```bash
   cp .env.example .env
   # Edit .env and set GOOGLE_APPLICATION_CREDENTIALS=./path/to/your-service-account.json
   ```

3. **Run backend**

   ```bash
   npm run dev
   ```

   API: `http://localhost:3000`

4. **Run the frontend (so you can see and use the app)**

   In a **second terminal**, from the project root:

   ```bash
   npm run dev:frontend
   ```

   Then **open in your browser:** [http://localhost:5173](http://localhost:5173)  
   (The API runs on port 3000; the app you see runs on 5173 and talks to it.)

   **If you don’t see your latest changes:** stop the frontend (Ctrl+C), run `npm run dev:frontend` again, and hard-refresh the page (Ctrl+Shift+R or Cmd+Shift+R).

## How to test with Postman

1. **POST** `http://localhost:3000/api/pronunciation/check`
2. **Body** → form-data:
   - `audio`: file (WAV, MP3, or WebM, &lt; 5MB)
   - `expectedWord`: text, e.g. `খাবার`
3. Send. Response shape:

   ```json
   {
     "expectedWord": "খাবার",
     "transcription": "কাবার",
     "score": 82,
     "passed": true,
     "feedback": "Almost correct, try refining the pronunciation."
   }
   ```

## Run locally (production build)

```bash
npm run build
npm start
```

Backend: `http://localhost:3000` (or `PORT` from `.env`).

## Config (env)

| Variable | Description | Default |
|----------|-------------|---------|
| `GOOGLE_APPLICATION_CREDENTIALS` | Path to Google service account JSON | required |
| `PORT` | Server port | 3000 |
| `PRONUNCIATION_PASS_THRESHOLD` | Pass threshold 0–100 | 75 |
| `MAX_AUDIO_SIZE_BYTES` | Max upload size (bytes) | 5242880 (5MB) |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window (ms) | 60000 |
| `RATE_LIMIT_MAX` | Max requests per window per IP | 30 |

## Security

- Allowed file types: wav, mp3, webm
- Max file size: 5MB
- Audio is not stored permanently (temp file deleted after request)
- Rate limiting and validation on the pronunciation endpoint
- Keep the service account JSON private and out of version control

## Future expansion (see comments in code)

- Sentence-level pronunciation
- Phoneme-based comparison
- Per-letter highlighting
- Storing user history and progress tracking
