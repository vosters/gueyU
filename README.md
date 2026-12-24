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

Study progress is saved in this browser and in `data/progress.json`. That file is local only and is not committed. Clearing site data does not erase the file; Reset progress on the Progress page clears both.

TTS uses OpenAI (`gpt-4o-mini-tts` + Mexican Spanish instructions) via `POST /api/tts`. Without a key, the app falls back to the browser voice.

Listening scenes are written with ChatGPT in Mexican Spanish:

```bash
yarn write-listening
```

That script reads each lesson’s practiced phrases, writes a new two-speaker conversation, and saves `lib/tutor/listening.ts`. Use `--lesson 1` for one scene, or `--assemble` to rebuild the file from drafts in `data/listening-drafts`.

Conversation prompts are written the same way:

```bash
yarn write-talk
```

That script writes one situated prompt per overview concept, asks for at least two original sentences, and saves the talk arrays in the module packs. Use `--lesson 1` for one lesson. Drafts stay in `data/talk-drafts`. After every lesson is written, run it again with `--apply`.

After a lesson is written or revised, check its accuracy with ChatGPT:

```bash
yarn review-lessons --lesson 2
```

That script reviews the overview and the rest of the lesson, then writes the findings to `data/lesson-reviews`. Fix every accuracy error before treating the lesson as finished.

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
├── data/progress.json   # Local study progress (gitignored)
└── pdfs/                # Archive source files
```
