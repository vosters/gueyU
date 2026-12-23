import { notFound } from "next/navigation"
import { ConceptView } from "@/components/tutor/ConceptView"
import { getConcept } from "@/lib/tutor/concepts"

interface PageProps {
  params: {
    id: string
  }
}

export default function ConceptPage({ params }: PageProps) {
  const concept = getConcept(params.id)
  if (!concept) notFound()
  return <ConceptView id={params.id} />
}
