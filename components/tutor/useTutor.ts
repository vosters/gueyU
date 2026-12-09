"use client"

import { useCallback, useEffect, useState } from "react"
import { loadState, saveState } from "@/lib/tutor/store"
import type { TutorState } from "@/lib/tutor/types"

export function useTutor() {
  const [state, setState] = useState<TutorState | null>(null)

  useEffect(function () {
    setState(loadState())
  }, [])

  const update = useCallback(function (next: TutorState) {
    saveState(next)
    setState(next)
  }, [])

  return { state, update }
}
