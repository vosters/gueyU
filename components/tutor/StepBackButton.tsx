"use client"

import { ShortcutKey } from "@/components/atoms"
import { Button } from "@/components/ui/button"

export function StepBackButton({ onBack }: { onBack?: () => void }) {
  if (!onBack) return null
  return (
    <Button
      type="button"
      variant="muted"
      size="fullSm"
      className="mt-3"
      onClick={onBack}
    >
      <ShortcutKey size="sm">←</ShortcutKey>
      Back
    </Button>
  )
}
