"use client"

import * as React from "react"
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
} from "next-themes"

/** Same core setup as Matinee: class strategy, system default, persisted preference. */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      storageKey="guey-theme"
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}
