"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { BlakeFormData, ProjectStage } from "./blake-flow"

const STAGES: { value: ProjectStage; title: string; description: string }[] = [
  {
    value: "clarify",
    title: "Clarify",
    description: "Defining the problem and aligning on goals.",
  },
  {
    value: "scope",
    title: "Scope",
    description: "Establishing what is in and what is out.",
  },
  {
    value: "wireframe",
    title: "Wireframe",
    description: "Laying out structure and flow.",
  },
  {
    value: "visual-design",
    title: "Visual Design",
    description: "Applying colour, type, and visual language.",
  },
  {
    value: "build",
    title: "Build",
    description: "Handing off or developing the product.",
  },
  {
    value: "qa",
    title: "QA",
    description: "Testing and refining before launch.",
  },
  {
    value: "ship",
    title: "Ship",
    description: "Ready to launch or already live.",
  },
]

interface Step2Props {
  formData: BlakeFormData
  onUpdate: (updates: Partial<BlakeFormData>) => void
  onNext: () => void
  onPrev: () => void
  step: number
  totalSteps: number
}

export function Step2({ formData, onUpdate, onNext, onPrev, step, totalSteps }: Step2Props) {
  const canProceed = formData.projectStage !== ""

  return (
    <div className="flex flex-col gap-10">
      <p className="text-xs text-muted-foreground tabular-nums">
        {step + 1} / {totalSteps}
      </p>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-medium tracking-tight text-foreground">
          What stage is this project at?
        </h1>
        <p className="text-sm text-muted-foreground">
          Select where you are starting from.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        {STAGES.map((stage) => (
          <button
            key={stage.value}
            type="button"
            onClick={() => onUpdate({ projectStage: stage.value })}
            className={cn(
              "flex items-baseline gap-4 rounded-lg border px-4 py-3.5 text-left transition-colors",
              formData.projectStage === stage.value
                ? "border-foreground bg-muted"
                : "border-border bg-background hover:bg-muted/50"
            )}
          >
            <span className="text-sm font-medium text-foreground w-28 shrink-0">
              {stage.title}
            </span>
            <span className="text-sm text-muted-foreground">
              {stage.description}
            </span>
          </button>
        ))}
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
