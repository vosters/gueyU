"use client"

import { useCallback, useEffect, useState } from "react"
import { hydrateState, loadState, saveState } from "@/lib/tutor/store"
import type { TutorState } from "@/lib/tutor/types"

export function useTutor() {
  const [state, setState] = useState<TutorState | null>(null)

  useEffect(function () {
    let cancelled = false
    hydrateState()
      .then(function (next) {
        if (cancelled) return
        setState(function (current) {
          return current ?? next
        })
      })
      .catch(function (error) {
        console.error("Could not hydrate progress", error)
        if (!cancelled) {
          setState(function (current) {
            return current ?? loadState()
          })
        }
      })
    return function () {
      cancelled = true
    }
  }, [])

  const update = useCallback(function (next: TutorState) {
    saveState(next)
    setState(next)
  }, [])

  return { state, update }
}
