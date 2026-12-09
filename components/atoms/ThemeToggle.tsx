"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { SegmentedControl } from "./SegmentedControl"

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
] as const

type ThemeOption = (typeof THEME_OPTIONS)[number]["value"]

/** Light / Dark / System — same behavior as Matinee’s ThemeToggle. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(
    function () {
      setMounted(true)
    },
    []
  )

  const active: ThemeOption =
    mounted && (theme === "light" || theme === "dark" || theme === "system")
      ? theme
      : "system"

  return (
    <SegmentedControl
      aria-label="Color theme"
      value={active}
      onChange={setTheme}
      options={THEME_OPTIONS}
      disabled={!mounted}
      className={className}
    />
  )
}
