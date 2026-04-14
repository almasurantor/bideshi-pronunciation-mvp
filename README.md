# Bideshi

Bangla learning frontend plus a pronunciation-check API (Express + Google Speech-to-Text).

## Run

```bash
npm install
cd frontend && npm install && cd ..
npm run dev:frontend
```

Open [http://localhost:5173](http://localhost:5173).

Course content lives in `frontend/data/courseData.ts`.

Optional API (needs `GOOGLE_APPLICATION_CREDENTIALS` in `.env`):

```bash
npm run dev
```
