"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Headline,
  Muted,
  Paragraph,
} from "@/components/ui/typography"
import {
  Card,
  EnterActionLabel,
  SegmentedControl,
  ShortcutKey,
  choiceShortcutLabel,
} from "@/components/atoms"
import type { Exercise } from "@/lib/tutor/types"
import type { ListeningScene } from "@/lib/tutor/lesson-types"
import { speakSequence, stopSpeaking } from "./speak"

type Pace = "natural" | "slower"

let preferredPace: Pace = "natural"

function clipsFor(exercise: Exercise) {
  const listening = exercise.listening
  if (!listening) return []
  const scene = listening.scene
  const indexes =
    listening.scope === "line" && listening.line !== undefined
      ? [listening.line]
      : scene.lines.map(function (_, index) {
          return index
        })
  return indexes.map(function (index) {
    const line = scene.lines[index]
    return {
      text: line.es,
      voice: scene.speakers[line.speaker].voice,
      speaker: line.speaker,
    }
  })
}

export function ListeningFeedbackTranscript({ scene }: { scene: ListeningScene }) {
  const [open, setOpen] = useState(false)
  const [english, setEnglish] = useState(false)
  return (
    <div>
      <Button
        variant="ghost"
        size="sm"
        className="h-7 px-2 text-xs text-muted-foreground"
        aria-expanded={open}
        onClick={function () {
          setOpen(!open)
        }}
      >
        {open ? "Hide transcript" : "See transcript"}
      </Button>
      {open ? (
        <div className="mt-3">
          <Button
            variant="ghost"
            size="sm"
            className="mb-3 h-7 px-2 text-xs text-muted-foreground"
            aria-pressed={english}
            onClick={function () {
              setEnglish(!english)
            }}
          >
            {english ? "Hide English" : "Show English"}
          </Button>
          <ListeningTranscript scene={scene} showEnglish={english} />
        </div>
      ) : null}
    </div>
  )
}

export function ListeningTranscript({
  scene,
  showEnglish,
}: {
  scene: ListeningScene
  showEnglish: boolean
}) {
  return (
    <ol className="space-y-3">
      {scene.lines.map(function (line, index) {
        return (
          <li key={index} className="border-b border-border pb-3 last:border-0 last:pb-0">
            <Muted as="p" className="mb-1 text-sm font-medium">
              {scene.speakers[line.speaker].name}
            </Muted>
            <Paragraph className="mb-0 font-medium text-foreground">{line.es}</Paragraph>
            {showEnglish ? (
              <Paragraph size="small" className="mt-1 mb-0">
                {line.en}
              </Paragraph>
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}

export function ListeningExercise({
  exercise,
  draft,
  onDraft,
  onChoose,
  onCheck,
  onContinue,
  onBack,
  onHint,
  hint,
  grading,
  children,
}: {
  exercise: Exercise
  draft: string
  onDraft: (value: string) => void
  onChoose: (choice: string) => void
  onCheck: () => void
  onContinue: () => void
  onBack?: () => void
  onHint: () => void
  hint: boolean
  grading: boolean
  children?: ReactNode
}) {
  const listening = exercise.listening
  const [pace, setPace] = useState<Pace>(preferredPace)
  const [speaker, setSpeaker] = useState<string | null>(null)
  const paceRef = useRef(pace)
  paceRef.current = pace

  function play(nextPace: Pace = paceRef.current) {
    const clips = clipsFor(exercise)
    const rate = nextPace === "slower" ? 0.75 : 1
    void speakSequence(
      clips,
      { pace: "natural", rate },
      function (index) {
        const clip = clips[index]
        if (clip) setSpeaker(clip.speaker)
      }
    ).then(function () {
      setSpeaker(null)
    })
  }

  useEffect(
    function () {
      function onKeyDown(event: KeyboardEvent) {
        if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
        const key = event.key.length === 1 ? event.key.toLowerCase() : ""
        const isP = event.code === "KeyP" || key === "p"
        const isS = event.code === "KeyS" || key === "s"
        if (isS) {
          const target = event.target as HTMLElement | null
          if (target) {
            const tag = target.tagName
            if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return
            if (target.isContentEditable) return
          }
          event.preventDefault()
          event.stopPropagation()
          stopSpeaking()
          setSpeaker(null)
          return
        }
        if (!isP) return
        event.preventDefault()
        event.stopPropagation()
        play(paceRef.current)
      }
      window.addEventListener("keydown", onKeyDown, true)
      return function () {
        window.removeEventListener("keydown", onKeyDown, true)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [exercise]
  )

  useEffect(
    function () {
      if (!exercise.listening || !exercise.listening.autoplay) return
      play(paceRef.current)
      return function () {
        stopSpeaking()
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [exercise]
  )

  if (!listening) return null
  const scene = listening.scene
  const openTranscript = listening.transcript === "open"
  const isChoice = exercise.kind === "choice"
  const isDictation = exercise.kind === "dictation"

  return (
    <Card spacing="none" className="overflow-hidden p-0 md:p-0">
      <div className="border-b border-border px-5 py-4">
        <div className="mb-1 flex items-center justify-between gap-3">
          <Muted as="p" className="mb-0">
            {listening.label}
          </Muted>
          <SegmentedControl
            aria-label="Playback speed"
            value={pace}
            onChange={function (value) {
              const next = value as Pace
              preferredPace = next
              setPace(next)
              play(next)
            }}
            options={[
              { value: "natural", label: "Natural" },
              { value: "slower", label: "Slower" },
            ]}
          />
        </div>
        <Headline level={2} className="mb-0 text-2xl">
          {scene.setup}
        </Headline>
        <Muted as="p" className="mt-2 mb-0">
          {scene.speakers.a.name} and {scene.speakers.b.name}
          {speaker ? " · " + scene.speakers[speaker as "a" | "b"].name + " is speaking" : ""}
        </Muted>
      </div>
      <div className="px-5 py-4">
        <div className="mb-4 flex flex-wrap gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={function () {
              play()
            }}
          >
            <ShortcutKey size="sm">P</ShortcutKey>
            {listening.scope === "line" ? "Play this line" : "Play the scene"}
          </Button>
          <Button
            variant="ghost"
            className="gap-2"
            onClick={function () {
              stopSpeaking()
              setSpeaker(null)
            }}
          >
            <ShortcutKey size="sm">S</ShortcutKey>
            Stop
          </Button>
        </div>
        <Paragraph size="large" className="mb-4 font-medium text-foreground">
          {exercise.prompt}
        </Paragraph>
        {openTranscript ? (
          <div className="mb-4">
            <ListeningTranscript scene={scene} showEnglish />
          </div>
        ) : null}
        {isChoice ? (
          <div className="flex flex-col gap-2">
            {(exercise.choices || []).map(function (choice, choiceIndex) {
              const shortcut = choiceShortcutLabel(choiceIndex)
              return (
                <Button
                  key={choice}
                  variant="outline"
                  className="h-auto justify-start gap-3 whitespace-normal rounded-xl px-3 py-3 text-left"
                  onClick={function () {
                    onChoose(choice)
                  }}
                >
                  {shortcut ? <ShortcutKey size="sm">{shortcut}</ShortcutKey> : null}
                  <span className="min-w-0 flex-1 text-left leading-snug">{choice}</span>
                </Button>
              )
            })}
          </div>
        ) : null}
        {isDictation ? (
          <div>
            <Input
              aria-label="Your answer in Spanish"
              value={draft}
              onChange={function (event) {
                onDraft(event.target.value)
              }}
              onKeyDown={function (event) {
                if (event.key !== "Enter") return
                event.preventDefault()
                onCheck()
              }}
              placeholder="Spanish"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              autoFocus
              disabled={grading}
            />
            {children}
            <div className="mt-4 flex gap-2">
              <Button variant="outline" className="flex-1 gap-2" disabled={grading} onClick={onHint}>
                <ShortcutKey size="sm">H</ShortcutKey>
                Hint
              </Button>
              <Button className="flex-1" disabled={grading} onClick={onCheck}>
                <EnterActionLabel size="sm">Check</EnterActionLabel>
              </Button>
            </div>
          </div>
        ) : null}
        {!isChoice && !isDictation ? (
          <Button className="mt-2" size="full" onClick={onContinue}>
            <EnterActionLabel>Continue</EnterActionLabel>
          </Button>
        ) : null}
        {onBack ? (
          <Button type="button" variant="ghost" size="sm" className="mt-3 h-9 w-full gap-2 text-muted-foreground" onClick={onBack}>
            <ShortcutKey size="sm">←</ShortcutKey>
            Back
          </Button>
        ) : null}
        {hint && exercise.rule && isDictation ? null : null}
      </div>
    </Card>
  )
}
