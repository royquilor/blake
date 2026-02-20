"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import type { BlakeFormData, ProjectType, Role } from "./blake-flow"

const PROJECT_TYPES: { value: ProjectType; label: string }[] = [
  { value: "website", label: "Website" },
  { value: "web-app", label: "Web App" },
  { value: "mobile-app", label: "Mobile App" },
  { value: "branding", label: "Branding" },
  { value: "other", label: "Other" },
]

const ROLES: { value: Role; title: string; description: string }[] = [
  {
    value: "designer",
    title: "Designer",
    description: "Designing and delivering the work.",
  },
  {
    value: "client",
    title: "Client",
    description: "Commissioning the work.",
  },
]

interface Step0Props {
  formData: BlakeFormData
  onUpdate: (updates: Partial<BlakeFormData>) => void
  onNext: () => void
  step: number
  totalSteps: number
}

export function Step0({ formData, onUpdate, onNext, step, totalSteps }: Step0Props) {
  const canProceed = formData.role !== ""

  return (
    <div className="flex flex-col gap-10">
      <p className="text-xs text-muted-foreground tabular-nums">
        {step + 1} / {totalSteps}
      </p>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-medium tracking-tight text-foreground">
          Let&apos;s align on the basics.
        </h1>
        <p className="text-sm text-muted-foreground">
          A few details before we begin.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        <Field>
          <FieldLabel htmlFor="project-name">
            What&apos;s this project called?
          </FieldLabel>
          <Input
            id="project-name"
            placeholder="Optional"
            value={formData.projectName}
            onChange={(e) => onUpdate({ projectName: e.target.value })}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="project-type">
            What kind of project is this?
          </FieldLabel>
          <Select
            value={formData.projectType}
            onValueChange={(value) =>
              onUpdate({ projectType: value as ProjectType })
            }
          >
            <SelectTrigger id="project-type">
              <SelectValue placeholder="Select a type" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {PROJECT_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium leading-snug text-foreground">
            Who are you in this project?
          </p>
          <div className="grid grid-cols-2 gap-3">
            {ROLES.map((role) => (
              <button
                key={role.value}
                type="button"
                onClick={() => onUpdate({ role: role.value })}
                className={cn(
                  "flex flex-col gap-1.5 rounded-lg border p-4 text-left transition-colors",
                  formData.role === role.value
                    ? "border-foreground bg-muted"
                    : "border-border bg-background hover:bg-muted/50"
                )}
              >
                <span className="text-sm font-medium text-foreground">
                  {role.title}
                </span>
                <span className="text-xs leading-relaxed text-muted-foreground">
                  {role.description}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <Button onClick={onNext} disabled={!canProceed}>
          Continue
        </Button>
      </div>
    </div>
  )
}
