import { StatusText } from "@/components/ui/typography"
import { CONCEPT_STATUS_LABEL } from "@/lib/tutor/concept-mastery"
import type { ConceptStatus } from "@/lib/tutor/types"

const TONE: Record<ConceptStatus, "success" | "warning" | "error" | "info"> = {
  new: "info",
  weak: "error",
  developing: "warning",
  practiced: "info",
  strong: "success",
}

export function ConceptStatusLabel({ status }: { status: ConceptStatus }) {
  return (
    <StatusText type={TONE[status]} className="font-medium">
      {CONCEPT_STATUS_LABEL[status]}
    </StatusText>
  )
}
