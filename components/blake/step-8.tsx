"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { computeRisks } from "./risks"
import type {
  BlakeFormData,
  ProjectType,
  ProjectStage,
  PriorityLevel,
  WeeklyAvailability,
  ResponseTime,
  DefinitionOfDone,
  RevisionCount,
  RevisionTimebox,
  TimelineTemplate,
} from "./blake-flow"

// --- Formatters ---

function formatProjectType(v: ProjectType | "") {
  const map: Record<ProjectType, string> = {
    website: "Website",
    "web-app": "Web App",
    "mobile-app": "Mobile App",
    branding: "Branding",
    other: "Other",
  }
  return map[v as ProjectType] ?? "—"
}

function formatStage(v: ProjectStage | "") {
  const map: Record<ProjectStage, string> = {
    clarify: "Clarify",
    scope: "Scope",
    wireframe: "Wireframe",
    "visual-design": "Visual Design",
    build: "Build",
    qa: "QA",
    ship: "Ship",
  }
  return map[v as ProjectStage] ?? "—"
}

function formatPriority(v: PriorityLevel | "") {
  const map: Record<PriorityLevel, string> = {
    high: "High",
    medium: "Medium",
    low: "Low",
  }
  return map[v as PriorityLevel] ?? "—"
}

function formatAvailability(v: WeeklyAvailability | "", role: BlakeFormData["role"]) {
  if (role === "client") {
    const map: Record<WeeklyAvailability, string> = {
      "lt-5": "Under 1 hour / week",
      "5-10": "1–3 hours / week",
      "10-20": "3–5 hours / week",
      "20+": "5+ hours / week",
    }
    return map[v as WeeklyAvailability] ?? "—"
  }
  const map: Record<WeeklyAvailability, string> = {
    "lt-5": "Under 5 hours / week",
    "5-10": "5–10 hours / week",
    "10-20": "10–20 hours / week",
    "20+": "20+ hours / week",
  }
  return map[v as WeeklyAvailability] ?? "—"
}

function formatResponseTime(v: ResponseTime | "") {
  const map: Record<ResponseTime, string> = {
    "few-hours": "Within a few hours",
    "24h": "Within 24 hours",
    "48h": "Within 48 hours",
    flexible: "Flexible",
  }
  return map[v as ResponseTime] ?? "—"
}

function formatDefinitionOfDone(v: DefinitionOfDone | "") {
  const map: Record<DefinitionOfDone, string> = {
    "approved-designs": "Approved designs",
    "completed-handoff": "Completed handoff",
    "live-in-production": "Live in production",
    "written-signoff": "Written sign-off",
  }
  return map[v as DefinitionOfDone] ?? "—"
}

function formatRevisions(formData: BlakeFormData) {
  if (formData.revisionModel === "count") {
    const map: Record<RevisionCount, string> = {
      "1": "1 round",
      "2": "2 rounds",
      "3": "3 rounds",
      "4+": "4+ rounds",
    }
    return map[formData.revisionCount as RevisionCount] ?? "—"
  }
  if (formData.revisionModel === "timebox") {
    const map: Record<RevisionTimebox, string> = {
      "1-week": "1-week window",
      "2-weeks": "2-week window",
      "1-month": "1-month window",
      "per-milestone": "Per milestone",
    }
    return map[formData.revisionTimebox as RevisionTimebox] ?? "—"
  }
  return "—"
}

function formatTimeline(formData: BlakeFormData) {
  if (formData.timelineTemplate === "custom") {
    if (formData.timelineStartDate && formData.timelineEndDate) {
      return `${formData.timelineStartDate} – ${formData.timelineEndDate}`
    }
    return "Custom"
  }
  const map: Record<TimelineTemplate, string> = {
    "1-week": "1 week",
    "2-weeks": "2 weeks",
    "1-month": "1 month",
    "6-weeks": "6 weeks",
    "2-3-months": "2–3 months",
    custom: "Custom",
  }
  return map[formData.timelineTemplate as TimelineTemplate] ?? "—"
}

// --- Markdown generator ---

function generateMarkdown(formData: BlakeFormData): string {
  const mustHaveItems = [
    ...formData.mustHave,
    ...((formData.mustHaveCustom ?? "").trim() ? [formData.mustHaveCustom.trim()] : []),
  ]
  const shouldHaveItems = [
    ...formData.shouldHave,
    ...((formData.shouldHaveCustom ?? "").trim() ? [formData.shouldHaveCustom.trim()] : []),
  ]
  const laterItems = [
    ...formData.later,
    ...((formData.laterCustom ?? "").trim() ? [formData.laterCustom.trim()] : []),
  ]
  const risks = computeRisks(formData)

  const lines: (string | null)[] = [
    "# Project Alignment Summary",
    "",
    formData.projectName ? `**Project:** ${formData.projectName}` : null,
    `**Type:** ${formatProjectType(formData.projectType)}`,
    `**Role:** ${formData.role === "designer" ? "Designer" : "Client"}`,
    `**Stage:** ${formatStage(formData.projectStage)}`,
    "",
    "## Commitments",
    "",
    `- **Priority:** ${formatPriority(formData.priorityLevel)}`,
    `- **Availability:** ${formatAvailability(formData.weeklyAvailability, formData.role)}`,
    `- **Expected response time:** ${formatResponseTime(formData.responseTime)}`,
    "",
    "## Scope",
    "",
    "**Must-have**",
    ...mustHaveItems.map((item) => `- ${item}`),
    mustHaveItems.length === 0 ? "- —" : null,
    "",
    shouldHaveItems.length > 0 ? "**Should-have**" : null,
    ...shouldHaveItems.map((item) => `- ${item}`),
    shouldHaveItems.length > 0 ? "" : null,
    laterItems.length > 0 ? "**Later**" : null,
    ...laterItems.map((item) => `- ${item}`),
    laterItems.length > 0 ? "" : null,
    "## Deliverables",
    "",
    ...formData.deliverables.map((d) => `- ${d}`),
    formData.deliverables.length === 0 ? "- —" : null,
    "",
    `**Definition of done:** ${formatDefinitionOfDone(formData.definitionOfDone)}`,
    "",
    "## Revisions",
    "",
    formatRevisions(formData),
    "",
    "## Timeline",
    "",
    `**Duration:** ${formatTimeline(formData)}`,
    formData.assetDeadline ? `**Assets due:** ${formData.assetDeadline}` : null,
    "",
    risks.length > 0 ? "## Risk Flags" : null,
    risks.length > 0 ? "" : null,
    ...risks.map((r) => `- **${r.title}:** ${r.description}`),
    risks.length > 0 ? "" : null,
    "## Change Request Protocol",
    "",
    "Any changes outside the agreed scope require a written change request. This includes additional features, redesigns of completed work, or scope additions. A new timeline and cost will be agreed upon before work begins.",
  ]

  return lines.filter((l) => l !== null).join("\n")
}

// --- Component ---

interface Step8Props {
  formData: BlakeFormData
  onPrev: () => void
  onReset: () => void
  step: number
  totalSteps: number
}

export function Step8({ formData, onPrev, onReset, step, totalSteps }: Step8Props) {
  const [copied, setCopied] = useState(false)

  const mustHaveItems = [
    ...formData.mustHave,
    ...((formData.mustHaveCustom ?? "").trim() ? [formData.mustHaveCustom.trim()] : []),
  ]
  const shouldHaveItems = [
    ...formData.shouldHave,
    ...((formData.shouldHaveCustom ?? "").trim() ? [formData.shouldHaveCustom.trim()] : []),
  ]
  const laterItems = [
    ...formData.later,
    ...((formData.laterCustom ?? "").trim() ? [formData.laterCustom.trim()] : []),
  ]
  const risks = computeRisks(formData)

  function handleCopy() {
    navigator.clipboard.writeText(generateMarkdown(formData)).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }).catch(() => {
      // Clipboard access denied or unavailable — no-op
    })
  }

  function handleDownload() {
    const blob = new Blob([generateMarkdown(formData)], { type: "text/markdown" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${formData.projectName ? formData.projectName.toLowerCase().replace(/\s+/g, "-") : "alignment"}-summary.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    setTimeout(() => URL.revokeObjectURL(url), 100)
  }

  return (
    <div className="flex flex-col gap-10">
      <p className="text-xs text-muted-foreground tabular-nums">
        {step + 1} / {totalSteps}
      </p>

      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-medium tracking-tight text-foreground">
          Your alignment summary.
        </h1>
        <p className="text-sm text-muted-foreground">
          Review this before the project begins. Share it with the other party.
        </p>
      </div>

      {/* Summary document */}
      <div className="flex flex-col gap-6 rounded-lg border border-border bg-muted/30 p-6">

        {/* Header */}
        <div className="flex flex-col gap-1 border-b border-border pb-5">
          <p className="text-base font-medium text-foreground">
            {formData.projectName || "Untitled project"}
          </p>
          <p className="text-sm text-muted-foreground">
            {formatProjectType(formData.projectType)}
            {" · "}
            {formData.role === "designer" ? "Designer" : "Client"}
            {" · "}
            {formatStage(formData.projectStage)}
          </p>
        </div>

        {/* Commitments */}
        <SummarySection title="Commitments">
          <SummaryRow label="Priority" value={formatPriority(formData.priorityLevel)} />
          <SummaryRow label="Availability" value={formatAvailability(formData.weeklyAvailability, formData.role)} />
          <SummaryRow label="Response time" value={formatResponseTime(formData.responseTime)} />
        </SummarySection>

        {/* Scope */}
        <SummarySection title="Scope">
          <SummaryList label="Must-have" items={mustHaveItems} />
          {shouldHaveItems.length > 0 && (
            <SummaryList label="Should-have" items={shouldHaveItems} />
          )}
          {laterItems.length > 0 && (
            <SummaryList label="Later" items={laterItems} />
          )}
        </SummarySection>

        {/* Deliverables */}
        <SummarySection title="Deliverables">
          <SummaryList label="Deliverables" items={formData.deliverables} />
          <SummaryRow label="Definition of done" value={formatDefinitionOfDone(formData.definitionOfDone)} />
        </SummarySection>

        {/* Revisions */}
        <SummarySection title="Revisions">
          <SummaryRow label="Model" value={formatRevisions(formData)} />
        </SummarySection>

        {/* Timeline */}
        <SummarySection title="Timeline">
          <SummaryRow label="Duration" value={formatTimeline(formData)} />
          {formData.assetDeadline && (
            <SummaryRow label="Assets due" value={formData.assetDeadline} />
          )}
        </SummarySection>

        {/* Risk flags */}
        {risks.length > 0 && (
          <SummarySection title="Risk flags">
            {risks.map((risk) => (
              <div key={risk.id} className="flex flex-col gap-0.5">
                <p className="text-sm font-medium text-foreground">{risk.title}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">{risk.description}</p>
              </div>
            ))}
          </SummarySection>
        )}

        {/* Change request protocol */}
        <SummarySection title="Change request protocol">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Any changes outside the agreed scope require a written change request.
            This includes additional features, redesigns of completed work, or scope additions.
            A new timeline and cost will be agreed upon before work begins.
          </p>
        </SummarySection>

      </div>

      {/* Actions */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Button onClick={handleCopy}>
            {copied ? "Copied" : "Copy summary"}
          </Button>
          <Button variant="outline" onClick={handleDownload}>
            Download .md
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={onPrev}>
            Back
          </Button>
          <button
            type="button"
            onClick={onReset}
            className="text-sm text-muted-foreground underline-offset-4 hover:underline transition-colors"
          >
            Start over
          </button>
        </div>
      </div>
    </div>
  )
}

function SummarySection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {title}
      </p>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="w-36 shrink-0 text-xs text-muted-foreground">{label}</span>
      <span className="text-sm text-foreground">{value}</span>
    </div>
  )
}

function SummaryList({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="w-36 shrink-0 text-xs text-muted-foreground">{label}</span>
      <ul className="flex flex-col gap-1">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-foreground">
            {item}
          </li>
        ))}
        {items.length === 0 && (
          <li className="text-sm text-muted-foreground">—</li>
        )}
      </ul>
    </div>
  )
}
