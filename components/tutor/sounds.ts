type FeedbackSound = "correct" | "incorrect" | "partial"

let sharedContext: AudioContext | null = null

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!AudioCtx) return null
  if (!sharedContext) sharedContext = new AudioCtx()
  return sharedContext
}

function tone(
  ctx: AudioContext,
  frequency: number,
  startAt: number,
  duration: number,
  options: {
    type?: OscillatorType
    gain?: number
    slideTo?: number
  } = {}
) {
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()
  oscillator.type = options.type || "sine"
  oscillator.frequency.setValueAtTime(frequency, startAt)
  if (options.slideTo) {
    oscillator.frequency.linearRampToValueAtTime(
      options.slideTo,
      startAt + duration
    )
  }

  const peak = options.gain ?? 0.08
  gain.gain.setValueAtTime(0.0001, startAt)
  gain.gain.exponentialRampToValueAtTime(peak, startAt + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration)

  oscillator.connect(gain)
  gain.connect(ctx.destination)
  oscillator.start(startAt)
  oscillator.stop(startAt + duration + 0.02)
}

/** Soft UI feedback beeps — no audio files required. */
export function playFeedbackSound(kind: FeedbackSound) {
  const ctx = getContext()
  if (!ctx) return

  const start = function () {
    const now = ctx.currentTime
    if (kind === "correct") {
      // Bright ascending sparkle
      tone(ctx, 523.25, now, 0.12, { gain: 0.07, type: "triangle" })
      tone(ctx, 659.25, now + 0.08, 0.12, { gain: 0.07, type: "triangle" })
      tone(ctx, 783.99, now + 0.16, 0.18, { gain: 0.08, type: "sine" })
      return
    }
    if (kind === "partial") {
      // Soft two-note “almost”
      tone(ctx, 392, now, 0.14, { gain: 0.05, type: "sine" })
      tone(ctx, 493.88, now + 0.1, 0.16, { gain: 0.05, type: "sine" })
      return
    }
    // Incorrect — low, short, muted
    tone(ctx, 220, now, 0.16, {
      gain: 0.06,
      type: "triangle",
      slideTo: 165,
    })
    tone(ctx, 164.81, now + 0.05, 0.18, { gain: 0.04, type: "sine" })
  }

  if (ctx.state === "suspended") {
    void ctx.resume().then(start)
    return
  }
  start()
}

/** A short rising fanfare for finishing a session. */
export function playCelebrationSound() {
  const ctx = getContext()
  if (!ctx) return

  const start = function () {
    const now = ctx.currentTime
    tone(ctx, 523.25, now, 0.16, { gain: 0.07, type: "triangle" })
    tone(ctx, 659.25, now + 0.1, 0.16, { gain: 0.07, type: "triangle" })
    tone(ctx, 783.99, now + 0.2, 0.18, { gain: 0.07, type: "triangle" })
    tone(ctx, 1046.5, now + 0.32, 0.42, { gain: 0.08, type: "sine" })
    tone(ctx, 1318.51, now + 0.42, 0.5, { gain: 0.04, type: "sine" })
    tone(ctx, 1567.98, now + 0.52, 0.55, { gain: 0.03, type: "sine" })
  }

  if (ctx.state === "suspended") {
    void ctx.resume().then(start)
    return
  }
  start()
}

export function playGradeSound(verdict: string) {
  if (verdict === "correct") playFeedbackSound("correct")
  else if (verdict === "partial") playFeedbackSound("partial")
  else if (verdict === "incorrect") playFeedbackSound("incorrect")
}
