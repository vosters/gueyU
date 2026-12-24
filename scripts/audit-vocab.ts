import fs from "fs"
import path from "path"
import { PATH_ORDER } from "../lib/tutor/path"
import { unknownInLesson } from "../lib/tutor/known-vocab"

const ROOT = path.resolve(__dirname, "..")

function main() {
  const report: Record<string, Array<{ where: string; tokens: string[] }>> = {}
  let lessons = 0
  let sentences = 0
  for (let i = 0; i < PATH_ORDER.length; i++) {
    const lessonNumber = PATH_ORDER[i]
    const found = unknownInLesson(lessonNumber)
    if (!found.length) continue
    lessons += 1
    sentences += found.length
    report[String(lessonNumber)] = found
    const unique: Record<string, boolean> = {}
    for (let j = 0; j < found.length; j++) {
      for (let k = 0; k < found[j].tokens.length; k++) unique[found[j].tokens[k]] = true
    }
    console.log(
      "lesson " +
        lessonNumber +
        ": " +
        found.length +
        " sentences, " +
        Object.keys(unique).sort().join(", ")
    )
  }
  const outPath = path.join(ROOT, "data", "vocab-audit.json")
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n")
  console.log("lessons with untaught words: " + lessons)
  console.log("sentences: " + sentences)
}

main()
