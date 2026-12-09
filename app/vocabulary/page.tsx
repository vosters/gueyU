"use client"

import { useState, useEffect } from "react"
import { Shell } from "@/components/tutor/Shell"
import { Alert, BackLink, Card } from "@/components/atoms"
import { Input } from "@/components/ui/input"
import { Headline, Muted, Paragraph, Subtle } from "@/components/ui/typography"

interface VocabularyEntry {
  spanish: string
  english: string
  category?: string
  lesson?: number
}

export default function VocabularyPage() {
  const [vocabulary, setVocabulary] = useState<VocabularyEntry[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [flippedCard, setFlippedCard] = useState<number | null>(null)

  useEffect(() => {
    fetch("/api/vocabulary")
      .then((res) => res.json())
      .then((data) => setVocabulary(data))
      .catch((err) => console.error("Error loading vocabulary:", err))
  }, [])

  const categories = [
    "all",
    ...Array.from(new Set(vocabulary.map((v) => v.category || "uncategorized"))),
  ]

  const filteredVocabulary = vocabulary.filter((v) => {
    const matchesSearch =
      searchTerm === "" ||
      v.spanish.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.english.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory =
      filterCategory === "all" ||
      v.category === filterCategory ||
      (!v.category && filterCategory === "uncategorized")
    return matchesSearch && matchesCategory
  })

  return (
    <Shell>
      <BackLink href="/archive">Back to archive</BackLink>
      <Headline level={1} className="mb-0">
        Dictionary extract
      </Headline>
      <Paragraph size="small" className="mt-2">
        Archived dump from the Accelerated Spanish dictionary. Tutor review uses
        the curated phrase bank, not this list.
      </Paragraph>

      <div className="mt-6 flex flex-col gap-3">
        <Input
          placeholder="Search vocabulary…"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="h-11 rounded-xl border border-input bg-card px-3 text-sm"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "all" ? "All categories" : cat}
            </option>
          ))}
        </select>
      </div>

      {vocabulary.length === 0 ? (
        <Alert
          className="mt-6"
          variant="warning"
          title="No vocabulary found"
          description="Run npm run extract-pdfs"
        />
      ) : (
        <>
          <Muted as="p" className="mt-4 mb-3">
            Showing {filteredVocabulary.length} of {vocabulary.length}
          </Muted>
          <div className="space-y-3">
            {filteredVocabulary.map((entry, index) => (
              <Card
                key={index}
                spacing="none"
                className="cursor-pointer transition-colors hover:border-primary/40"
                onClick={() =>
                  setFlippedCard(flippedCard === index ? null : index)
                }
              >
                <Headline level={4} className="mb-1 text-primary">
                  {flippedCard === index ? entry.english : entry.spanish}
                </Headline>
                {flippedCard !== index ? (
                  <Subtle>Tap to reveal</Subtle>
                ) : null}
                {(entry.category || entry.lesson) && (
                  <Muted as="p" className="mt-3 mb-0 text-xs">
                    {[entry.category, entry.lesson ? `Lesson ${entry.lesson}` : null]
                      .filter(Boolean)
                      .join(" · ")}
                  </Muted>
                )}
              </Card>
            ))}
          </div>
        </>
      )}
    </Shell>
  )
}
