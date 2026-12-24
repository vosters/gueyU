# Spanish tutor UI

Patterns follow Matinee’s atoms/ui kit (`Card`, `Headline`, `Paragraph`, `Button`, `Alert`, `BackLink`, `ProgressBar`), with a palette for Mexican Spanish study.

Coursework is the tutor path and phrase bank only. Lesson numbers follow the path order: getting started, everyday words, por and para, life situations, opinions and conversation, then idioms and set phrases. **Placement** (`/placement`) is a production and listening check. Items come from Volume 1 exposure, high-frequency core concepts, and the por/para contrasts, with common surrounding words. Enter checks the answer and then advances, the same way lesson steps do. A listening item plays on load, **Hear it** uses `P`, and **Back** uses `←`. Chunks A also cold-opens the lesson dialogue. When that dialogue names the speakers, each turn uses a different voice and the names are not spoken. A pass marks Tested out until delayed review. A close miss is partial and still shows the rule. A miss marks Needs practice for that concept only. Each theme starts with an **Overview**: the theme and can-do, a jump row of the lesson words, then one card per word. Each word card has the word and its meaning in a header, a decision line for the choice the learner should remember, an optional explanation sentence, a conjugation table when the card is a verb or tense job, a Spanish/English example table with at least two examples, and a shaded Related forms section. Verb examples vary the subject. Contrast lessons such as por and para are organized by job, with paired near-miss examples that use words the learner already knows. The Overview shows every pair and grammar sentence the later nodes will ask the learner to produce. Production examples, conversation prompts, sample replies, and listening lines stay inside previously taught words or the most common everyday Spanish. The concept page shows the same examples, the same conjugation tables, and a Related card that links parent, child, and sibling concepts such as parecer, parecerse a, and parece que. A parent verb page shows every tense. A verb’s tense jobs are child concepts, so ser cannot become Strong from present-only practice. Then chunks → grammar → listening → conversation → recap. After a graded listening answer, **See transcript** shows each line’s English under the Spanish. Recap asks for every lesson pair. Conversation gives every overview concept its own situated prompt, asks for at least two original sentences, grades only what the visible prompt asks, and Hint appears only when a hint exists. Lessons are drafted with `yarn write-lesson`. After a lesson is written or revised, `yarn review-lessons` checks accuracy and teaching quality. Leftover untaught words, including conversation and listening, are rewritten with `yarn rewrite-vocab`, which skips lessons that are already done. Missed conversation turns queue the AI’s short corrected phrase into **Review** (not the whole freestyle prompt). Accelerated Spanish PDFs/extracts stay under **Archive** — browseable, not deleted, not the daily course.

## Palette

| Token | Role |
| --- | --- |
| `--primary` | Duolingo lime (`#58CC02`) — actions, progress, correct highlights |
| `--secondary` | Duolingo sky blue (`#1CB0F6`) — links |
| `--accent` | Streak gold (`#FFC800`) — daily-minute meter |
| `--destructive` | Mistake red (`#FF4B4B`) |
| `--background` | Light gray paper |
| `--card` | White panels |

## Prefer

```tsx
import { Card, Alert, BackLink, ProgressBar, ProgressRing, StatCard, ShortcutKey, PhraseTable, ConjugationTable } from "@/components/atoms"
import { Button } from "@/components/ui/button"
import { Headline, Paragraph, Muted } from "@/components/ui/typography"
```

Use `ShortcutKey` for choice letters (`A`/`B`), replay (`P`), hint (`H`), and back (`←`). Pass `bordered={false}` for a borderless glyph (used by `EnterActionLabel` for `↵` on Continue/Check). Tone options: `default`, `onPrimary`, `onPrimaryTonal` (deep green on the lime button — default for Enter). Session steps show a **Back** control under the primary CTA when prior history exists (`←` also works). On a lesson Saved screen, **Next** is the Enter action and opens the next segment; **Back to today** sits below it and uses `←`. After recap, Enter returns to today. `H` is ignored while focus is in the answer field so you can still type Spanish words with *h*. Wire the real key handlers in the screen — the badge is visual only.

For buttons, prefer the shared CVA options over repeated utility classes: `variant="muted"` for quiet actions, `size="xs"` for inline disclosure controls, `size="fullSm"` for the quiet full-width Back action, `size="choice"` for answer choices, and `width="grow" | "full"` for container width. Keep `className` for contextual spacing such as `mt-3`, not for rebuilding a standard button.

`ProgressRing` is the circular form of `ProgressBar`. The end of a session uses it in `SessionCelebration` to show today’s minutes and how much of the lesson is done.

Theme uses `next-themes` like Matinee (`attribute="class"`, `defaultTheme="system"`, `enableSystem`). Toggle with `ThemeToggle` (Light / Dark / System) in the shell footer.

Do not hand-roll `bg-red-50` boxes, raw `h1` styles, or one-off `hover:bg-gray-50` cards.
