"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ThemeToggle } from "@/components/atoms"
import { cn } from "@/lib/utils"
import { Muted } from "@/components/ui/typography"

const nav = [
  { href: "/curriculum", label: "Path" },
  { href: "/placement", label: "Check" },
  { href: "/progress", label: "Progress" },
  { href: "/archive", label: "Archive" },
]

export function Shell({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const pathname = usePathname() || "/"
  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="fixed left-3 top-3 z-20 -translate-y-24 rounded-full border border-border bg-card px-3 py-2 text-sm text-foreground shadow-sm focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-10 border-b border-border/80 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-2 px-3 py-2 sm:px-4">
          <Link
            href="/"
            className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg"
          >
            GÜEY UNIVERSITY
          </Link>
          <nav aria-label="Main" className="flex items-center gap-0.5 sm:gap-1">
            {nav.map(function (item) {
              const current =
                pathname === item.href ||
                (item.href === "/archive" &&
                  (pathname.startsWith("/lessons") ||
                    pathname.startsWith("/workbooks") ||
                    pathname.startsWith("/archive")))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-2 text-sm transition-colors hover:bg-[hsl(var(--surface-hover))] hover:text-foreground sm:px-3",
                    current
                      ? "bg-muted font-medium text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>
      </header>
      <main
        id="main-content"
        className={cn("mx-auto max-w-lg px-4 py-6 pb-16", className)}
      >
        {children}
      </main>
      <footer className="mx-auto max-w-lg px-4 pb-8">
        <div className="flex flex-col items-center gap-3">
          <ThemeToggle />
          <Muted as="p" className="mb-0 text-center text-xs">
            Mexican Spanish
          </Muted>
        </div>
      </footer>
    </div>
  )
}
