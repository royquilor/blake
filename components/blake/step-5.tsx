"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { BlakeFormData, RevisionModel, RevisionCount, RevisionTimebox } from "./blake-flow"

const MODEL_OPTIONS: { value: RevisionModel; title: string; description: string }[] = [
  {
    value: "count",
    title: "Revision rounds",
    description: "A fixed number of consolidated feedback rounds.",
  },
  {
    value: "timebox",
    title: "Time window",
    description: "A defined period to review and request changes.",
  },
]

const COUNT_OPTIONS: { value: RevisionCount; title: string; description: string }[] = [
  { value: "1", title: "1 round", description: "One consolidated set of changes." },
  { value: "2", title: "2 rounds", description: "Two separate rounds of feedback." },
  { value: "3", title: "3 rounds", description: "Three rounds. Standard for most projects." },
  { value: "4+", title: "4+ rounds", description: "More flexibility. Define terms upfront." },
]

const TIMEBOX_OPTIONS: { value: RevisionTimebox; title: string; description: string }[] = [
  { value: "1-week", title: "1 week", description: "All feedback within one week of delivery." },
  { value: "2-weeks", title: "2 weeks", description: "Two weeks to review and consolidate." },
  { value: "1-month", title: "1 month", description: "Extended window for larger projects." },
  { value: "per-milestone", title: "Per milestone", description: "Each milestone has its own review window." },
]

interface Step5Props {
  formData: BlakeFormData
  onUpdate: (updates: Partial<BlakeFormData>) => void
  onNext: () => void
  onPrev: () => void
  step: number
  totalSteps: number
}

export function Step5({ formData, onUpdate, onNext, onPrev, step, totalSteps }: Step5Props) {
  const canProceed =
    formData.revisionModel === "count"
      ? formData.revisionCount !== ""
      : formData.revisionModel === "timebox"
        ? formData.revisionTimebox !== ""
        : false

  function selectModel(value: RevisionModel) {
    onUpdate({ revisionModel: value, revisionCount: "", revisionTimebox: "" })
  }

  return (
    <div className="flex flex-col gap-10">
      <p className="text-xs text-muted-foreground tabular-nums">
        {step + 1} / {totalSteps}
      </p>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-medium tracking-tight text-foreground">
          How will revisions work?
        </h1>
        <p className="text-sm text-muted-foreground">
          Clear revision terms reduce friction later.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-foreground">Revision model</p>
          <div className="grid grid-cols-2 gap-3">
            {MODEL_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => selectModel(option.value)}
                className={cn(
                  "flex flex-col gap-1.5 rounded-lg border p-4 text-left transition-colors",
                  formData.revisionModel === option.value
                    ? "border-foreground bg-muted"
                    : "border-border bg-background hover:bg-muted/50"
                )}
              >
                <span className="text-sm font-medium text-foreground">{option.title}</span>
                <span className="text-xs leading-relaxed text-muted-foreground">{option.description}</span>
              </button>
            ))}
          </div>
        </div>

        {formData.revisionModel === "count" && (
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-foreground">How many rounds?</p>
            <div className="grid grid-cols-2 gap-3">
              {COUNT_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onUpdate({ revisionCount: option.value })}
                  className={cn(
                    "flex flex-col gap-1.5 rounded-lg border p-4 text-left transition-colors",
                    formData.revisionCount === option.value
                      ? "border-foreground bg-muted"
                      : "border-border bg-background hover:bg-muted/50"
                  )}
                >
                  <span className="text-sm font-medium text-foreground">{option.title}</span>
                  <span className="text-xs leading-relaxed text-muted-foreground">{option.description}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {formData.revisionModel === "timebox" && (
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-foreground">How long is the review window?</p>
            <div className="grid grid-cols-2 gap-3">
              {TIMEBOX_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onUpdate({ revisionTimebox: option.value })}
                  className={cn(
                    "flex flex-col gap-1.5 rounded-lg border p-4 text-left transition-colors",
                    formData.revisionTimebox === option.value
                      ? "border-foreground bg-muted"
                      : "border-border bg-background hover:bg-muted/50"
                  )}
                >
                  <span className="text-sm font-medium text-foreground">{option.title}</span>
                  <span className="text-xs leading-relaxed text-muted-foreground">{option.description}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Button variant="outline" onClick={onPrev}>
          Back
        </Button>
        <Button onClick={onNext} disabled={!canProceed}>
          Continue
        </Button>
      </div>
    </div>
  )
}
