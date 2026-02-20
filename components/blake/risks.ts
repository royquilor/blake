import type { BlakeFormData } from "./blake-flow"

export type RiskFlag = {
  id: string
  title: string
  description: string
}

export function computeRisks(formData: BlakeFormData): RiskFlag[] {
  const risks: RiskFlag[] = []

  // Low priority + short deadline
  const shortDeadlines = ["1-week", "2-weeks"]
  if (
    formData.priorityLevel === "low" &&
    shortDeadlines.includes(formData.timelineTemplate)
  ) {
    risks.push({
      id: "low-priority-tight-deadline",
      title: "Low priority with a tight deadline",
      description:
        "This project is marked as low priority but has a short timeline. This may create pressure without clear motivation.",
    })
  }

  // No assets confirmed
  if (formData.assetReadiness.length === 0 && formData.deliverables.length > 0) {
    risks.push({
      id: "missing-assets",
      title: "No assets confirmed as ready",
      description:
        "No assets have been marked as ready. This may delay the start of work once the project begins.",
    })
  }

  // Slow response time
  if (formData.responseTime === "48h" || formData.responseTime === "flexible") {
    risks.push({
      id: "slow-response",
      title: "Slow expected response time",
      description:
        "Response time is set to 48 hours or more. This may slow feedback cycles and extend the overall timeline.",
    })
  }

  // Overloaded must-have list
  const mustHaveCount =
    formData.mustHave.length + ((formData.mustHaveCustom ?? "").trim() ? 1 : 0)
  if (mustHaveCount >= 4) {
    risks.push({
      id: "overloaded-must-have",
      title: "Must-have list is at capacity",
      description:
        "All must-have slots are filled. Consider moving lower-priority items to Should-have to keep the scope focused.",
    })
  }

  return risks
}
