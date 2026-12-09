const cache = new Map<string, string>()
let currentAudio: HTMLAudioElement | null = null
let playGeneration = 0

export async function speakSpanish(text: string) {
  if (typeof window === "undefined") return
  const trimmed = text.trim()
  if (!trimmed) return

  stopSpeaking()
  const generation = playGeneration

  try {
    const url = await getAudioUrl(trimmed)
    if (generation !== playGeneration) return
    const audio = new Audio(url)
    currentAudio = audio
    await audio.play()
  } catch {
    if (generation !== playGeneration) return
    speakBrowserFallback(trimmed)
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

async function getAudioUrl(text: string) {
  const cached = cache.get(text)
  if (cached) return cached

  const response = await fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  })

  if (!response.ok) {
    throw new Error("OpenAI TTS unavailable")
  }

  const blob = await response.blob()
  const url = URL.createObjectURL(blob)
  cache.set(text, url)
  return url
}

function speakBrowserFallback(text: string) {
  if (!window.speechSynthesis) return
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = "es-MX"
  utterance.rate = 0.92
  const voices = window.speechSynthesis.getVoices()
  const mexican = voices.find(function (voice) {
    return voice.lang === "es-MX"
  })
  const spanish = voices.find(function (voice) {
    return voice.lang.indexOf("es") === 0
  })
  if (mexican) utterance.voice = mexican
  else if (spanish) utterance.voice = spanish
  window.speechSynthesis.speak(utterance)
}
