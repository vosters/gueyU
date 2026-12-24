# Spanish tutor

Personalized Mexican Spanish practice for Michael. Daily study runs on short lessons and a phrase bank — not the full Accelerated Spanish book text.

## What is coursework

- Tutor path: 78 lessons with overview / chunk / grammar / listening / conversation / recap nodes. Lesson numbers follow the path order. The Overview teaches every pair and grammar sentence before Chunks or Grammar asks the learner to produce it. Lessons 1–4 are getting started: first verbs and question words. Every catalog verb is taught in the required tense jobs: infinitive, present, preterite, imperfect, future, conditional, gerund, past participle, present subjunctive, imperfect subjunctive, and affirmative and negative commands. Lessons 5–17 cover everyday words. Lesson 18 is por and para, organized by the jobs of that choice. Later lessons cover life situations, opinions and conversation, and the idiom and set-phrase lessons from the Accelerated Spanish workbooks. Volume 1 dictionary rows are exposure until those items are produced on the path.
- Placement: `/placement` is a production and listening check. A pass tests a concept out until delayed review. A miss assigns only that concept.
- Frequency inventory: `data/curriculum/concept-priority.json`, built from CREA, Lara’s Mexican fundamental vocabulary, and the concept catalog. Rank is evidence, not the syllabus.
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

Lessons are written with ChatGPT GPT-6.2 Sol:

```bash
yarn write-lesson --lesson 18
```

That script revises the Overview, examples, pairs, grammar, and talk, then saves a draft in `data/lesson-drafts`. Run it again with `--apply` to write the lesson files. Production examples stay inside words from earlier lessons or the most common everyday Spanish. Check that with `yarn audit-vocab`. Rewrite leftover untaught words with:

```bash
yarn rewrite-vocab
```

That script skips lessons that are already rewritten, prints which lesson it is rewriting, and applies each finished lesson before moving to the next. It also rewrites conversation prompts, sample replies, and listening lines that still use untaught words. Use `--lesson 4` for one lesson, or `--dry-run` to list the remaining lessons. Listening scenes are written with ChatGPT in Mexican Spanish:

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

That script reviews accuracy and teaching quality, then writes the findings to `data/lesson-reviews`. Fix every accuracy or pedagogy error before treating the lesson as finished.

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
