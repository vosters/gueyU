const cache = new Map<string, string>()
let currentAudio: HTMLAudioElement | null = null
let playGeneration = 0

export interface SpeakOptions {
  voice?: string
  pace?: "learner" | "natural"
  /** Playback speed of the audio element. 1 is the recorded pace. */
  rate?: number
}

export interface SpeakClip {
  text: string
  voice?: string
}

export async function speakSpanish(text: string, options: SpeakOptions = {}) {
  if (typeof window === "undefined") return
  const trimmed = text.trim()
  if (!trimmed) return

  stopSpeaking()
  const generation = playGeneration

  try {
    const url = await getAudioUrl(trimmed, options)
    if (generation !== playGeneration) return
    const audio = new Audio(url)
    audio.playbackRate = options.rate || 1
    currentAudio = audio
    await audio.play()
  } catch {
    if (generation !== playGeneration) return
    speakBrowserFallback(trimmed, options)
  }
}

/** Play several clips in order. Resolves when the last clip ends or playback is stopped. */
export async function speakSequence(
  clips: SpeakClip[],
  options: SpeakOptions = {},
  onClip?: (index: number) => void
) {
  if (typeof window === "undefined" || clips.length === 0) return
  stopSpeaking()
  const generation = playGeneration
  const urls = clips.map(function (clip) {
    return getAudioUrl(clip.text.trim(), {
      voice: clip.voice,
      pace: options.pace,
    }).catch(function () {
      return ""
    })
  })

  for (let i = 0; i < clips.length; i++) {
    if (generation !== playGeneration) return
    const text = clips[i].text.trim()
    if (!text) continue
    if (onClip) onClip(i)
    const url = await urls[i]
    if (generation !== playGeneration) return
    const clipOptions = { ...options, voice: clips[i].voice }
    if (!url) {
      await speakBrowserFallback(text, clipOptions, i)
      continue
    }
    await new Promise<void>(function (resolve) {
      const audio = new Audio(url)
      audio.playbackRate = options.rate || 1
      currentAudio = audio
      const done = function () {
        resolve()
      }
      audio.onended = done
      audio.onerror = function () {
        if (generation === playGeneration) {
          speakBrowserFallback(text, clipOptions, i).then(done)
        } else {
          done()
        }
      }
      const poll = window.setInterval(function () {
        if (generation !== playGeneration) {
          window.clearInterval(poll)
          resolve()
        }
      }, 80)
      audio.addEventListener("ended", function () {
        window.clearInterval(poll)
      })
      audio.play().catch(function () {
        window.clearInterval(poll)
        if (generation === playGeneration) {
          speakBrowserFallback(text, clipOptions, i).then(done)
        } else {
          done()
        }
      })
      audio.addEventListener("ended", done)
    })
    if (generation !== playGeneration) return
    if (i < clips.length - 1) {
      await new Promise(function (resolve) {
        window.setTimeout(resolve, 180)
      })
    }
  }
}

export function stopSpeaking() {
  playGeneration += 1
  if (currentAudio) {
    currentAudio.pause()
    currentAudio.currentTime = 0
    currentAudio = null
  }
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
}

async function getAudioUrl(text: string, options: SpeakOptions): Promise<string> {
  const key = (options.voice || "") + "|" + (options.pace || "learner") + "|" + text
  const cached = cache.get(key)
  if (cached) return cached

  const response = await fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      voice: options.voice,
      pace: options.pace,
    }),
  })

  if (!response.ok) {
    throw new Error("OpenAI TTS unavailable")
  }

  const blob = await response.blob()
  const url = URL.createObjectURL(blob)
  cache.set(key, url)
  return url
}

function speakBrowserFallback(
  text: string,
  options: SpeakOptions = {},
  speakerIndex = 0
): Promise<void> {
  return new Promise(function (resolve) {
    if (!window.speechSynthesis) {
      resolve()
      return
    }
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = "es-MX"
    const base = options.pace === "natural" ? 1.05 : 0.92
    utterance.rate = base * (options.rate || 1)
    const voices = window.speechSynthesis.getVoices()
    const mexican = voices.filter(function (voice) {
      return voice.lang === "es-MX"
    })
    const spanish = voices.filter(function (voice) {
      return voice.lang.indexOf("es") === 0
    })
    const pool = mexican.length > 0 ? mexican : spanish
    const voiceIndex = options.voice ? speakerIndex % Math.max(1, pool.length) : 0
    if (pool.length > 0) utterance.voice = pool[voiceIndex]
    if (options.voice && pool.length < 2 && speakerIndex % 2 === 1) {
      utterance.pitch = 0.8
    }
    utterance.onend = function () {
      resolve()
    }
    utterance.onerror = function () {
      resolve()
    }
    window.speechSynthesis.speak(utterance)
  })
}
