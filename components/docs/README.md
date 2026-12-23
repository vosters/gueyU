# Spanish tutor UI

Patterns follow Matinee’s atoms/ui kit (`Card`, `Headline`, `Paragraph`, `Button`, `Alert`, `BackLink`, `ProgressBar`), with a palette for Mexican Spanish study.

Coursework is the tutor path and phrase bank only. Each theme starts with an **Overview**: the theme and can-do, a jump row of the lesson words, then one card per word. Each word card has the word and its meaning in a header, an optional explanation sentence, a Spanish/English example table, and a shaded Related forms section. Then chunks → grammar → listening → conversation → recap. Missed conversation turns queue the AI’s short corrected phrase into **Review** (not the whole freestyle prompt). Accelerated Spanish PDFs/extracts stay under **Archive** — browseable, not deleted, not the daily course.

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
import { Card, Alert, BackLink, ProgressBar, ProgressRing, StatCard, ShortcutKey, PhraseTable } from "@/components/atoms"
import { Button } from "@/components/ui/button"
import { Headline, Paragraph, Muted } from "@/components/ui/typography"
```

Use `ShortcutKey` for choice letters (`A`/`B`), replay (`P`), hint (`H`), and back (`←`). Pass `bordered={false}` for a borderless glyph (used by `EnterActionLabel` for `↵` on Continue/Check). Tone options: `default`, `onPrimary`, `onPrimaryTonal` (deep green on the lime button — default for Enter). Session steps show a **Back** control under the primary CTA when prior history exists (`←` also works). `H` is ignored while focus is in the answer field so you can still type Spanish words with *h*. Wire the real key handlers in the screen — the badge is visual only.

`ProgressRing` is the circular form of `ProgressBar`. The end of a session uses it in `SessionCelebration` to show today’s minutes and how much of the lesson is done.

Theme uses `next-themes` like Matinee (`attribute="class"`, `defaultTheme="system"`, `enableSystem`). Toggle with `ThemeToggle` (Light / Dark / System) in the shell footer.

Do not hand-roll `bg-red-50` boxes, raw `h1` styles, or one-off `hover:bg-gray-50` cards.
