"use client"

import { Button } from "@/components/ui/button"
import { Field, FieldLabel, FieldSeparator } from "@/components/ui/field"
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
import type { BlakeFormData, BudgetRange, AssetItem, ProjectType } from "./blake-flow"

type ScopeCategory = {
  mustHave: [string, string, string]
  shouldHave: [string, string, string]
  later: [string, string, string]
}

const SUGGESTIONS: Record<ProjectType | "fallback", ScopeCategory> = {
  website: {
    mustHave: ["Homepage", "Navigation", "Contact section"],
    shouldHave: ["About page", "Mobile responsiveness", "Basic SEO"],
    later: ["Blog", "Analytics", "CMS"],
  },
  "web-app": {
    mustHave: ["User authentication", "Core feature flow", "Dashboard"],
    shouldHave: ["User profile", "Notifications", "Search"],
    later: ["Analytics", "Data export", "API integrations"],
  },
  "mobile-app": {
    mustHave: ["Onboarding flow", "Core screens", "Navigation"],
    shouldHave: ["Push notifications", "Settings screen", "User profile"],
    later: ["Offline mode", "Dark mode", "Social sharing"],
  },
  branding: {
    mustHave: ["Logo design", "Colour palette", "Typography system"],
    shouldHave: ["Brand guidelines", "Icon set", "Social templates"],
    later: ["Motion guidelines", "Photography direction", "Print assets"],
  },
  other: {
    mustHave: ["Primary deliverable", "Core functionality", "Key user flow"],
    shouldHave: ["Documentation", "Review process", "Testing"],
    later: ["Phase 2 features", "Nice to have", "Post-launch improvements"],
  },
  fallback: {
    mustHave: ["Primary deliverable", "Core functionality", "Key user flow"],
    shouldHave: ["Documentation", "Review process", "Testing"],
    later: ["Phase 2 features", "Nice to have", "Post-launch improvements"],
  },
}

const BUDGET_OPTIONS: { value: BudgetRange; label: string }[] = [
  { value: "under-1k", label: "Under $1,000" },
  { value: "1k-5k", label: "$1,000 – $5,000" },
  { value: "5k-20k", label: "$5,000 – $20,000" },
  { value: "20k-plus", label: "$20,000+" },
  { value: "not-disclosed", label: "Not disclosed" },
]

const ASSET_OPTIONS: { value: AssetItem; label: string }[] = [
  { value: "copy", label: "Copy" },
  { value: "images", label: "Images" },
  { value: "brand-guidelines", label: "Brand guidelines" },
  { value: "fonts", label: "Fonts" },
]

interface Step3Props {
  formData: BlakeFormData
  onUpdate: (updates: Partial<BlakeFormData>) => void
  onNext: () => void
  onPrev: () => void
  step: number
  totalSteps: number
}

export function Step3({ formData, onUpdate, onNext, onPrev, step, totalSteps }: Step3Props) {
  const suggestions =
    (formData.projectType ? SUGGESTIONS[formData.projectType as ProjectType] : null) ??
    SUGGESTIONS.fallback

  const hasMustHave =
    formData.mustHave.length > 0 || (formData.mustHaveCustom ?? "").trim().length > 0
  const canProceed = hasMustHave

  function toggleSuggestion(
    field: "mustHave" | "shouldHave" | "later",
    value: string
  ) {
    const current = formData[field]
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    onUpdate({ [field]: updated })
  }

  function toggleAsset(value: AssetItem) {
    const current = formData.assetReadiness
    const updated = current.includes(value)
      ? current.filter((a) => a !== value)
      : [...current, value]
    onUpdate({ assetReadiness: updated })
  }

  return (
    <div className="flex flex-col gap-10">
      <p className="text-xs text-muted-foreground tabular-nums">
        {step + 1} / {totalSteps}
      </p>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-medium tracking-tight text-foreground">
          Let&apos;s define what success looks like.
        </h1>
        <p className="text-sm text-muted-foreground">
          Select what applies, or add your own.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        <ScopeSection
          label="Must-have"
          description="Non-negotiable for this project to be complete."
          suggestions={suggestions.mustHave}
          selected={formData.mustHave}
          customValue={formData.mustHaveCustom}
          onToggle={(v) => toggleSuggestion("mustHave", v)}
          onCustomChange={(v) => onUpdate({ mustHaveCustom: v })}
        />

        <ScopeSection
          label="Should-have"
          description="Important, but not a blocker."
          suggestions={suggestions.shouldHave}
          selected={formData.shouldHave}
          customValue={formData.shouldHaveCustom}
          onToggle={(v) => toggleSuggestion("shouldHave", v)}
          onCustomChange={(v) => onUpdate({ shouldHaveCustom: v })}
        />

        <ScopeSection
          label="Later"
          description="Out of scope for now. Can revisit."
          suggestions={suggestions.later}
          selected={formData.later}
          customValue={formData.laterCustom}
          onToggle={(v) => toggleSuggestion("later", v)}
          onCustomChange={(v) => onUpdate({ laterCustom: v })}
        />

        <div className="flex flex-col gap-6 pt-2">
          <FieldSeparator>Optional</FieldSeparator>

          <Field>
            <FieldLabel htmlFor="budget-range">
              What is the rough budget for this project?
            </FieldLabel>
            <Select
              value={formData.budgetRange}
              onValueChange={(value) =>
                onUpdate({ budgetRange: value as BudgetRange })
              }
            >
              <SelectTrigger id="budget-range">
                <SelectValue placeholder="Select a range" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {BUDGET_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>

          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium leading-snug text-foreground">
              Which assets are already ready?
            </p>
            <div className="grid grid-cols-2 gap-2">
              {ASSET_OPTIONS.map((asset) => (
                <button
                  key={asset.value}
                  type="button"
                  onClick={() => toggleAsset(asset.value)}
                  className={cn(
                    "rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                    formData.assetReadiness.includes(asset.value)
                      ? "border-foreground bg-muted text-foreground"
                      : "border-border bg-background text-muted-foreground hover:bg-muted/50"
                  )}
                >
                  {asset.label}
                </button>
              ))}
            </div>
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

function ScopeSection({
  label,
  description,
  suggestions,
  selected,
  customValue,
  onToggle,
  onCustomChange,
}: {
  label: string
  description: string
  suggestions: readonly [string, string, string]
  selected: string[]
  customValue: string
  onToggle: (value: string) => void
  onCustomChange: (value: string) => void
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => onToggle(suggestion)}
            className={cn(
              "rounded-lg border px-3 py-2 text-sm transition-colors",
              selected.includes(suggestion)
                ? "border-foreground bg-muted text-foreground"
                : "border-border bg-background text-muted-foreground hover:bg-muted/50"
            )}
          >
            {suggestion}
          </button>
        ))}
      </div>

      <Input
        value={customValue ?? ""}
        onChange={(e) => onCustomChange(e.target.value)}
        placeholder="Add your own"
      />
    </div>
  )
}
