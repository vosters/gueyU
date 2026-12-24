import { getLessonMeta } from "../lib/tutor/curriculum"
import { unknownInLesson } from "../lib/tutor/known-vocab"
import { PATH_ORDER } from "../lib/tutor/path"
import {
  applyLessonDraft,
  draftLessonRewrite,
  lessonAlreadyRewritten,
  markLessonRewrittenIfClear,
} from "../lib/tutor/vocab-rewrite"

function argValue(name: string): string | undefined {
  const index = process.argv.indexOf(name)
  if (index === -1 || index + 1 >= process.argv.length) return undefined
  return process.argv[index + 1]
}

function hasFlag(name: string): boolean {
  return process.argv.indexOf(name) !== -1
}

function lessonLabel(lessonNumber: number): string {
  return "lesson " + lessonNumber + " — " + getLessonMeta(lessonNumber).theme
}

async function main() {
  const only = argValue("--lesson")
  const from = Number(argValue("--from") || "1")
  const to = Number(argValue("--to") || "78")
  const force = hasFlag("--force")
  const dryRun = hasFlag("--dry-run")
  const numbers = only
    ? [Number(only)]
    : PATH_ORDER.filter(function (number) {
        return number >= from && number <= to
      })

  const skipped: number[] = []
  const pending: number[] = []
  for (let i = 0; i < numbers.length; i++) {
    const lessonNumber = numbers[i]
    if (!force && lessonAlreadyRewritten(lessonNumber)) {
      skipped.push(lessonNumber)
      if (!dryRun) markLessonRewrittenIfClear(lessonNumber)
    } else {
      pending.push(lessonNumber)
    }
  }

  console.log(
    "Checking " +
      numbers.length +
      " lesson" +
      (numbers.length === 1 ? "" : "s") +
      ". " +
      skipped.length +
      " already rewritten, " +
      pending.length +
      " still need a rewrite."
  )
  if (skipped.length) {
    console.log("Skipping: " + skipped.join(", "))
  }
  if (pending.length === 0) {
    console.log("Nothing to rewrite.")
    return
  }
  if (dryRun) {
    for (let i = 0; i < pending.length; i++) {
      const lessonNumber = pending[i]
      const unknown = unknownInLesson(lessonNumber)
      console.log(
        "[" +
          (i + 1) +
          "/" +
          pending.length +
          "] would rewrite " +
          lessonLabel(lessonNumber) +
          " (" +
          unknown.length +
          (unknown.length === 1 ? " sentence)" : " sentences)")
      )
    }
    return
  }

  const failed: string[] = []
  for (let i = 0; i < pending.length; i++) {
    const lessonNumber = pending[i]
    const unknown = unknownInLesson(lessonNumber)
    console.log("")
    console.log(
      "[" + (i + 1) + "/" + pending.length + "] rewriting " + lessonLabel(lessonNumber)
    )
    console.log("  " + unknown.length + " sentences still use untaught words")
    try {
      const draft = await draftLessonRewrite(lessonNumber, force)
      if (!draft) {
        markLessonRewrittenIfClear(lessonNumber)
        console.log("  already clear")
        continue
      }
      applyLessonDraft(lessonNumber, draft)
      console.log("  applied " + lessonLabel(lessonNumber))
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      failed.push(lessonLabel(lessonNumber) + ": " + message)
      console.error("  failed: " + message)
    }
  }

  console.log("")
  console.log(
    "Done. Rewrote " +
      (pending.length - failed.length) +
      ", skipped " +
      skipped.length +
      ", failed " +
      failed.length +
      "."
  )
  if (failed.length) {
    for (let i = 0; i < failed.length; i++) console.error(failed[i])
    process.exit(1)
  }
}

main().catch(function (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
})
