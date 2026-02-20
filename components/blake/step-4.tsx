"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { BlakeFormData, DefinitionOfDone, ProjectType } from "./blake-flow"

const DELIVERABLES: Record<ProjectType | "fallback", string[]> = {
  website: [
    "Figma design file",
    "Clickable prototype",
    "Responsive layouts",
    "Style guide",
    "Design handoff",
    "Deployed site",
  ],
  "web-app": [
    "Figma design file",
    "Clickable prototype",
    "Component library",
    "Design handoff",
    "User flow documentation",
    "Deployed app",
  ],
  "mobile-app": [
    "Figma design file",
    "Clickable prototype",
    "Design system",
    "App store assets",
    "Handoff documentation",
    "Deployed app",
  ],
  branding: [
    "Logo files",
    "Brand guidelines",
    "Colour palette",
    "Typography guide",
    "Icon set",
    "Social templates",
  ],
  other: [
    "Design file",
    "Prototype",
    "Documentation",
    "Final deliverable package",
  ],
  fallback: [
    "Design file",
    "Prototype",
    "Documentation",
    "Final deliverable package",
  ],
}

const DEFINITION_OPTIONS: {
  value: DefinitionOfDone
  title: string
  description: string
}[] = [
  {
    value: "approved-designs",
    title: "Approved designs",
    description: "Client has reviewed and approved the final designs.",
  },
  {
    value: "completed-handoff",
    title: "Completed handoff",
    description: "All files have been handed off to the client or developer.",
  },
  {
    value: "live-in-production",
    title: "Live in production",
    description: "The product is deployed and publicly accessible.",
  },
  {
    value: "written-signoff",
    title: "Written sign-off",
    description: "Client has provided written confirmation of completion.",
  },
]

interface Step4Props {
  formData: BlakeFormData
  onUpdate: (updates: Partial<BlakeFormData>) => void
  onNext: () => void
  onPrev: () => void
  step: number
  totalSteps: number
}

export function Step4({ formData, onUpdate, onNext, onPrev, step, totalSteps }: Step4Props) {
  const deliverables =
    DELIVERABLES[formData.projectType as ProjectType] ?? DELIVERABLES.fallback

  const canProceed =
    formData.deliverables.length > 0 && formData.definitionOfDone !== ""

  function toggleDeliverable(value: string) {
    const current = formData.deliverables
    const updated = current.includes(value)
      ? current.filter((d) => d !== value)
      : [...current, value]
    onUpdate({ deliverables: updated })
  }

  return (
    <div className="flex flex-col gap-10">
      <p className="text-xs text-muted-foreground tabular-nums">
        {step + 1} / {totalSteps}
      </p>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-medium tracking-tight text-foreground">
          What are you delivering?
        </h1>
        <p className="text-sm text-muted-foreground">
          Select everything that will be handed over at the end.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-foreground">Deliverables</p>
          <div className="flex flex-wrap gap-2">
            {deliverables.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleDeliverable(item)}
                className={cn(
                  "rounded-lg border px-3 py-2 text-sm transition-colors",
                  formData.deliverables.includes(item)
                    ? "border-foreground bg-muted text-foreground"
                    : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-0.5">
            <p className="text-sm font-medium text-foreground">
              Definition of done
            </p>
            <p className="text-xs text-muted-foreground">
              When is this project considered complete?
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {DEFINITION_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => onUpdate({ definitionOfDone: option.value })}
                className={cn(
                  "flex flex-col gap-1.5 rounded-lg border p-4 text-left transition-colors",
                  formData.definitionOfDone === option.value
                    ? "border-foreground bg-muted"
                    : "border-border bg-background hover:bg-muted/50"
                )}
              >
                <span className="text-sm font-medium text-foreground">
                  {option.title}
                </span>
                <span className="text-xs leading-relaxed text-muted-foreground">
                  {option.description}
                </span>
              </button>
            ))}
          </div>
        </div>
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
