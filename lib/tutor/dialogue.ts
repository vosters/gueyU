export interface DialogueClip {
  text: string
  voice: string
  speaker: string
}

const VOICES = ["coral", "ash"]

function speakerKey(name: string): string {
  return name.trim().toLowerCase()
}

export function dialogueClips(dialogue: string): DialogueClip[] {
  const lines = dialogue
    .split(/\n+/)
    .map(function (line) {
      return line.trim()
    })
    .filter(Boolean)
  const labeled: Array<{ speaker: string; text: string }> = []
  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(/^([^:]{1,40}):\s*(.+)$/)
    if (!match) {
      labeled.length = 0
      break
    }
    labeled.push({ speaker: match[1].trim(), text: match[2].trim() })
  }
  if (labeled.length === 0) {
    return [{ text: dialogue.replace(/\s+/g, " ").trim(), voice: VOICES[0], speaker: "a" }]
  }
  const voices: Record<string, string> = {}
  let nextVoice = 0
  return labeled.map(function (line) {
    const key = speakerKey(line.speaker)
    if (!voices[key]) {
      voices[key] = VOICES[nextVoice % VOICES.length]
      nextVoice += 1
    }
    return {
      text: line.text,
      voice: voices[key],
      speaker: key,
    }
  })
}

export function spokenDialogue(dialogue: string): string {
  return dialogueClips(dialogue)
    .map(function (clip) {
      return clip.text
    })
    .join(" ")
}
