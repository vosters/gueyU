import Link from "next/link"
import { ThemeToggle } from "@/components/atoms"
import { cn } from "@/lib/utils"
import { Muted } from "@/components/ui/typography"

const nav = [
  { href: "/curriculum", label: "Path" },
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
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-border/80 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
          <Link
            href="/"
            className="font-heading text-lg font-semibold tracking-tight text-foreground"
          >
            GÜEY UNIVERSITY
          </Link>
          <nav className="flex items-center gap-1">
            {nav.map(function (item) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-[hsl(var(--surface-hover))] hover:text-foreground"
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>
      </header>
      <main className={cn("mx-auto max-w-lg px-4 py-6 pb-16", className)}>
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
