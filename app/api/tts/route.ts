import OpenAI from "openai"
import { NextResponse } from "next/server"

const MEXICAN_INSTRUCTIONS =
  "Speak clear Mexican Spanish (Mexico / es-MX). Natural conversational pronunciation. Moderate pace for a language learner. Do not use a Spain or Castilian accent."

const MAX_CHARS = 4096

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not configured" },
      { status: 503 }
    )
  }

  let body: { text?: unknown }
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
  const voice = process.env.OPENAI_TTS_VOICE || "coral"
  const openai = new OpenAI({ apiKey })

  try {
    const supportsInstructions = model.startsWith("gpt-4o")
    const speech = await openai.audio.speech.create({
      model,
      voice,
      input: text,
      response_format: "mp3",
      ...(supportsInstructions ? { instructions: MEXICAN_INSTRUCTIONS } : {}),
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
