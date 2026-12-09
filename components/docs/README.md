# Spanish tutor UI

Patterns follow Matinee’s atoms/ui kit (`Card`, `Headline`, `Paragraph`, `Button`, `Alert`, `BackLink`, `ProgressBar`), with a palette for Mexican Spanish study.

Coursework is the tutor path and phrase bank only. Accelerated Spanish PDFs/extracts stay under **Archive** — browseable, not deleted, not the daily course.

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
import { Card, Alert, BackLink, ProgressBar, StatCard, ShortcutKey } from "@/components/atoms"
import { Button } from "@/components/ui/button"
import { Headline, Paragraph, Muted } from "@/components/ui/typography"
```

Use `ShortcutKey` for choice letters (`A`/`B`), replay (`P`), and back (`←`). Pass `bordered={false}` for a borderless glyph (used by `EnterActionLabel` for `↵` on Continue/Check). Wire the real key handlers in the screen — the badge is visual only.

Theme uses `next-themes` like Matinee (`attribute="class"`, `defaultTheme="system"`, `enableSystem`). Toggle with `ThemeToggle` (Light / Dark / System) in the shell footer.

Do not hand-roll `bg-red-50` boxes, raw `h1` styles, or one-off `hover:bg-gray-50` cards.
