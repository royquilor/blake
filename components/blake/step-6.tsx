"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import type { BlakeFormData, TimelineTemplate } from "./blake-flow"

const TIMELINE_OPTIONS: { value: TimelineTemplate; label: string }[] = [
  { value: "1-week", label: "1 week" },
  { value: "2-weeks", label: "2 weeks" },
  { value: "1-month", label: "1 month" },
  { value: "6-weeks", label: "6 weeks" },
  { value: "2-3-months", label: "2–3 months" },
  { value: "custom", label: "Custom" },
]

interface Step6Props {
  formData: BlakeFormData
  onUpdate: (updates: Partial<BlakeFormData>) => void
  onNext: () => void
  onPrev: () => void
  step: number
  totalSteps: number
}

export function Step6({ formData, onUpdate, onNext, onPrev, step, totalSteps }: Step6Props) {
  const isCustom = formData.timelineTemplate === "custom"

  const canProceed = isCustom
    ? formData.timelineStartDate.trim() !== "" && formData.timelineEndDate.trim() !== ""
    : formData.timelineTemplate !== ""

  function selectTemplate(value: TimelineTemplate) {
    onUpdate({
      timelineTemplate: value,
      timelineStartDate: "",
      timelineEndDate: "",
    })
  }

  return (
    <div className="flex flex-col gap-10">
      <p className="text-xs text-muted-foreground tabular-nums">
        {step + 1} / {totalSteps}
      </p>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-medium tracking-tight text-foreground">
          When does this need to happen?
        </h1>
        <p className="text-sm text-muted-foreground">
          Set expectations around time before the work begins.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-foreground">Project timeline</p>
          <div className="flex flex-wrap gap-2">
            {TIMELINE_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => selectTemplate(option.value)}
                className={cn(
                  "rounded-lg border px-3 py-2 text-sm transition-colors",
                  formData.timelineTemplate === option.value
                    ? "border-foreground bg-muted text-foreground"
                    : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {isCustom && (
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="start-date">Start date</FieldLabel>
              <Input
                id="start-date"
                type="date"
                value={formData.timelineStartDate}
                onChange={(e) => onUpdate({ timelineStartDate: e.target.value })}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="end-date">End date</FieldLabel>
              <Input
                id="end-date"
                type="date"
                value={formData.timelineEndDate}
                onChange={(e) => onUpdate({ timelineEndDate: e.target.value })}
              />
            </Field>
          </div>
        )}

        <div className="flex flex-col gap-6">
          <FieldSeparator>Optional</FieldSeparator>
          <Field>
            <FieldLabel htmlFor="asset-deadline">
              When do assets need to be ready?
            </FieldLabel>
            <Input
              id="asset-deadline"
              type="date"
              value={formData.assetDeadline}
              onChange={(e) => onUpdate({ assetDeadline: e.target.value })}
            />
          </Field>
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
