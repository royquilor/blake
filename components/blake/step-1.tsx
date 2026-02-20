"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import type { BlakeFormData, PriorityLevel, WeeklyAvailability, ResponseTime } from "./blake-flow"

const PRIORITY_OPTIONS: {
  value: PriorityLevel
  title: string
  description: string
}[] = [
  {
    value: "high",
    title: "High",
    description: "Main focus right now.",
  },
  {
    value: "medium",
    title: "Medium",
    description: "Running alongside other work.",
  },
  {
    value: "low",
    title: "Low",
    description: "No urgency. It can wait.",
  },
]

const DESIGNER_AVAILABILITY_OPTIONS: { value: WeeklyAvailability; label: string }[] = [
  { value: "lt-5", label: "Under 5 hours" },
  { value: "5-10", label: "5–10 hours" },
  { value: "10-20", label: "10–20 hours" },
  { value: "20+", label: "20+ hours" },
]

const CLIENT_AVAILABILITY_OPTIONS: { value: WeeklyAvailability; label: string }[] = [
  { value: "lt-5", label: "Under 1 hour" },
  { value: "5-10", label: "1–3 hours" },
  { value: "10-20", label: "3–5 hours" },
  { value: "20+", label: "5+ hours" },
]

const RESPONSE_TIME_OPTIONS: { value: ResponseTime; label: string }[] = [
  { value: "few-hours", label: "Within a few hours" },
  { value: "24h", label: "Within 24 hours" },
  { value: "48h", label: "Within 48 hours" },
  { value: "flexible", label: "Flexible" },
]

interface Step1Props {
  formData: BlakeFormData
  onUpdate: (updates: Partial<BlakeFormData>) => void
  onNext: () => void
  onPrev: () => void
  step: number
  totalSteps: number
}

export function Step1({ formData, onUpdate, onNext, onPrev, step, totalSteps }: Step1Props) {
  const isDesigner = formData.role === "designer"

  const availabilityOptions = isDesigner
    ? DESIGNER_AVAILABILITY_OPTIONS
    : CLIENT_AVAILABILITY_OPTIONS

  const availabilityLabel = isDesigner
    ? "How many hours can you dedicate per week?"
    : "How many hours can you give to this project per week?"

  const responseTimeLabel = isDesigner
    ? "How quickly do you expect the client to respond?"
    : "How quickly do you expect the designer to respond?"

  const canProceed =
    formData.priorityLevel !== "" &&
    formData.weeklyAvailability !== "" &&
    formData.responseTime !== ""

  return (
    <div className="flex flex-col gap-10">
      <p className="text-xs text-muted-foreground tabular-nums">
        {step + 1} / {totalSteps}
      </p>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-medium tracking-tight text-foreground">
          What does your commitment look like?
        </h1>
        <p className="text-sm text-muted-foreground">
          This helps set realistic expectations for both sides.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium leading-snug text-foreground">
            How important is this project right now?
          </p>
          <div className="grid grid-cols-3 gap-3">
            {PRIORITY_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => onUpdate({ priorityLevel: option.value })}
                className={cn(
                  "flex flex-col gap-1.5 rounded-lg border p-4 text-left transition-colors",
                  formData.priorityLevel === option.value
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

        <Field>
          <FieldLabel htmlFor="weekly-availability">
            {availabilityLabel}
          </FieldLabel>
          <Select
            value={formData.weeklyAvailability}
            onValueChange={(value) =>
              onUpdate({ weeklyAvailability: value as WeeklyAvailability })
            }
          >
            <SelectTrigger id="weekly-availability">
              <SelectValue placeholder="Select availability" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {availabilityOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>

        <Field>
          <FieldLabel htmlFor="response-time">
            {responseTimeLabel}
          </FieldLabel>
          <Select
            value={formData.responseTime}
            onValueChange={(value) =>
              onUpdate({ responseTime: value as ResponseTime })
            }
          >
            <SelectTrigger id="response-time">
              <SelectValue placeholder="Select response time" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {RESPONSE_TIME_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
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
