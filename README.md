# Spanish tutor

Personalized Mexican Spanish practice for Michael. Daily study runs on short lessons and a phrase bank — not the full Accelerated Spanish book text.

## What is coursework

- Tutor path: 74 themes with overview / chunk / grammar / listening / conversation / recap nodes. Module 4 covers high-frequency everyday words. Module 5 covers the idiom and set-phrase lessons from the Accelerated Spanish workbooks, then myself, himself, and the other self forms, then the remaining workbook phrases such as hubiera and de veras.
- Review: curated English → Spanish phrases with spaced repetition
- Dialogues in theme packs are short, purpose-built practice — not imported lesson prose

## What is archive only

Keep these on disk for reference or later phrase mining. They are **not** assigned as the course:

- `pdfs/` — original Accelerated Spanish PDFs and workbooks
- `data/extracted/` — JSON from `npm run extract-pdfs`
- In-app **Archive** (`/archive`) — browse extracts without treating them as the path

Do not delete those source PDFs. Dictionary auto-extract was removed (parse junk); add phrases only via the curated tutor bank.

## Setup

```bash
npm install
cp .env.example .env.local
# set OPENAI_API_KEY for Mexican Spanish TTS (Hear it / listening)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port you pass).

TTS uses OpenAI (`gpt-4o-mini-tts` + Mexican Spanish instructions) via `POST /api/tts`. Without a key, the app falls back to the browser voice.

Optional extract (archive only):

```bash
npm run extract-pdfs
```

## Project structure

```
/
├── app/                 # Tutor UI + archive browsers
├── components/          # Tutor screens + Matinee-style UI kit
├── lib/tutor/           # Curriculum, phrase bank, grading, progress
├── data/extracted/      # Archive JSON (generated)
└── pdfs/                # Archive source files
```
