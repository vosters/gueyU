import fs from "fs"
import path from "path"

export function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/)
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line || line.startsWith("#")) continue
    const eq = line.indexOf("=")
    if (eq < 1) continue
    const key = line.slice(0, eq).trim()
    let value = line.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (!process.env[key]) process.env[key] = value
  }
}

export function loadProjectEnv() {
  loadEnvFile(path.resolve(__dirname, "../../.env.local"))
}

/** Lesson writing and review. GPT-6.2 Sol is the ChatGPT Instant model and the cost-effective default. */
export function lessonModel(): string {
  return process.env.OPENAI_LESSON_MODEL || process.env.OPENAI_SCENE_MODEL || "gpt-6.2-sol"
}

/** Everyday generation model for listening and talk. */
export function sceneModel(): string {
  return process.env.OPENAI_SCENE_MODEL || "gpt-6.2-sol"
}
