import type { Exercise } from "./types"
import type { TutorState } from "./types"
import { dueBankItems } from "./progress"

export function buildReview(state: TutorState, count = 8): Exercise[] {
  const due = dueBankItems(state).slice(0, count)
  return due.map(function (item) {
    return {
      id: "review-" + item.id,
      kind: "produce" as const,
      prompt: item.english,
      spanish: item.spanish,
      accept: [item.spanish],
      rule: item.rule,
      bankId: item.id,
    }
  })
}
