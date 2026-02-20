"use client"

import { Button } from "@/components/ui/button"
import { computeRisks } from "./risks"
import type { BlakeFormData } from "./blake-flow"

interface Step7Props {
  formData: BlakeFormData
  onNext: () => void
  onPrev: () => void
  step: number
  totalSteps: number
}

export function Step7({ formData, onNext, onPrev, step, totalSteps }: Step7Props) {
  const risks = computeRisks(formData)
  const hasRisks = risks.length > 0

  return (
    <div className="flex flex-col gap-10">
      <p className="text-xs text-muted-foreground tabular-nums">
        {step + 1} / {totalSteps}
      </p>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-medium tracking-tight text-foreground">
          Here&apos;s what I&apos;m noticing.
        </h1>
        <p className="text-sm text-muted-foreground">
          {hasRisks
            ? "These patterns may affect the project. Worth considering before you continue."
            : "Nothing unusual to flag. The project looks well-structured."}
        </p>
      </div>

      {hasRisks && (
        <div className="flex flex-col gap-3">
          {risks.map((risk) => (
            <div
              key={risk.id}
              className="flex flex-col gap-1.5 rounded-lg border border-border bg-muted/40 px-4 py-4"
            >
              <p className="text-sm font-medium text-foreground">{risk.title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {risk.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {!hasRisks && (
        <div className="rounded-lg border border-border bg-muted/40 px-4 py-4">
          <p className="text-sm text-muted-foreground">
            All commitments, scope, and timeline appear consistent with each other.
          </p>
        </div>
      )}

      <div className="flex items-center gap-3">
        <Button variant="outline" onClick={onPrev}>
          Back
        </Button>
        <Button onClick={onNext}>
          Review alignment
        </Button>
      </div>
    </div>
  )
}
