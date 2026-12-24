"use client"

import { useEffect, useRef } from "react"
import { ShortcutKey } from "@/components/atoms"
import { Button } from "@/components/ui/button"
import { isTextEntryTarget } from "./keyboard"

export function PlayAgainButton({
  onPlay,
  className,
  label = "Play again",
}: {
  onPlay: () => void
  className?: string
  label?: string
}) {
  const onPlayRef = useRef(onPlay)
  onPlayRef.current = onPlay

  useEffect(
    function () {
      function onKeyDown(event: KeyboardEvent) {
        if (event.repeat) return
        if (event.metaKey || event.ctrlKey || event.altKey) return
        if (isTextEntryTarget(event.target)) return
        const isP =
          event.code === "KeyP" ||
          (event.key.length === 1 && event.key.toLowerCase() === "p")
        if (!isP) return
        event.preventDefault()
        event.stopPropagation()
        onPlayRef.current()
      }
      window.addEventListener("keydown", onKeyDown, true)
      return function () {
        window.removeEventListener("keydown", onKeyDown, true)
      }
    },
    []
  )

  return (
    <Button variant="outline" className={className} onClick={onPlay}>
      <ShortcutKey size="sm">P</ShortcutKey>
      {label}
    </Button>
  )
}
