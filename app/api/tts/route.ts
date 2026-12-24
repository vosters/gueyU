import OpenAI from "openai"
import { NextResponse } from "next/server"

const MEXICAN_INSTRUCTIONS =
  "Speak clear Mexican Spanish (Mexico / es-MX). Natural conversational pronunciation. Moderate pace for a language learner. Do not use a Spain or Castilian accent."

const NATURAL_INSTRUCTIONS =
  "Speak Mexican Spanish (Mexico / es-MX) at a natural conversational pace, the way people talk in Mexico City. Use connected speech. Do not slow down for a learner. Do not use a Spain or Castilian accent."

const VOICES = [
  "alloy",
  "ash",
  "ballad",
  "coral",
  "echo",
  "fable",
  "nova",
  "onyx",
  "sage",
  "shimmer",
  "verse",
]

const MAX_CHARS = 4096

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not configured" },
      { status: 503 }
    )
  }

  let body: { text?: unknown; voice?: unknown; pace?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
  }

  const text = typeof body.text === "string" ? body.text.trim() : ""
  if (!text) {
    return NextResponse.json({ error: "text is required" }, { status: 400 })
  }
  if (text.length > MAX_CHARS) {
    return NextResponse.json(
      { error: `text exceeds ${MAX_CHARS} characters` },
      { status: 400 }
    )
  }

  const model = process.env.OPENAI_TTS_MODEL || "gpt-4o-mini-tts"
  const requestedVoice =
    typeof body.voice === "string" && VOICES.indexOf(body.voice) !== -1
      ? body.voice
      : ""
  const voice = requestedVoice || process.env.OPENAI_TTS_VOICE || "coral"
  const instructions =
    body.pace === "natural" ? NATURAL_INSTRUCTIONS : MEXICAN_INSTRUCTIONS
  const openai = new OpenAI({ apiKey })

  try {
    const supportsInstructions = model.startsWith("gpt-4o")
    const speech = await openai.audio.speech.create({
      model,
      voice,
      input: text,
      response_format: "mp3",
      ...(supportsInstructions ? { instructions } : {}),
    })

    const buffer = Buffer.from(await speech.arrayBuffer())
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "private, max-age=86400",
      },
    })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "TTS request failed"
    console.error("[tts]", message)
    return NextResponse.json({ error: message }, { status: 502 })
  }
}
