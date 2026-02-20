"use client"

import { useState } from "react"
import { Step0 } from "./step-0"
import { Step1 } from "./step-1"
import { Step2 } from "./step-2"
import { Step3 } from "./step-3"
import { Step4 } from "./step-4"
import { Step5 } from "./step-5"
import { Step6 } from "./step-6"
import { Step7 } from "./step-7"
import { Step8 } from "./step-8"

export type Role = "designer" | "client"
export type ProjectType = "website" | "web-app" | "mobile-app" | "branding" | "other"
export type PriorityLevel = "high" | "medium" | "low"
export type WeeklyAvailability = "lt-5" | "5-10" | "10-20" | "20+"
export type ResponseTime = "few-hours" | "24h" | "48h" | "flexible"
export type ProjectStage =
  | "clarify"
  | "scope"
  | "wireframe"
  | "visual-design"
  | "build"
  | "qa"
  | "ship"
export type BudgetRange = "under-1k" | "1k-5k" | "5k-20k" | "20k-plus" | "not-disclosed"
export type AssetItem = "copy" | "images" | "brand-guidelines" | "fonts"
export type DefinitionOfDone =
  | "approved-designs"
  | "completed-handoff"
  | "live-in-production"
  | "written-signoff"
export type RevisionModel = "count" | "timebox"
export type RevisionCount = "1" | "2" | "3" | "4+"
export type RevisionTimebox = "1-week" | "2-weeks" | "1-month" | "per-milestone"
export type TimelineTemplate =
  | "1-week"
  | "2-weeks"
  | "1-month"
  | "6-weeks"
  | "2-3-months"
  | "custom"

export interface BlakeFormData {
  // Step 0
  projectName: string
  projectType: ProjectType | ""
  role: Role | ""
  // Step 1
  priorityLevel: PriorityLevel | ""
  weeklyAvailability: WeeklyAvailability | ""
  responseTime: ResponseTime | ""
  // Step 2
  projectStage: ProjectStage | ""
  // Step 3
  mustHave: string[]
  mustHaveCustom: string
  shouldHave: string[]
  shouldHaveCustom: string
  later: string[]
  laterCustom: string
  budgetRange: BudgetRange | ""
  assetReadiness: AssetItem[]
  // Step 4
  deliverables: string[]
  definitionOfDone: DefinitionOfDone | ""
  // Step 5
  revisionModel: RevisionModel | ""
  revisionCount: RevisionCount | ""
  revisionTimebox: RevisionTimebox | ""
  // Step 6
  timelineTemplate: TimelineTemplate | ""
  timelineStartDate: string
  timelineEndDate: string
  assetDeadline: string
}

const initialData: BlakeFormData = {
  projectName: "",
  projectType: "",
  role: "",
  priorityLevel: "",
  weeklyAvailability: "",
  responseTime: "",
  projectStage: "",
  mustHave: [],
  mustHaveCustom: "",
  shouldHave: [],
  shouldHaveCustom: "",
  later: [],
  laterCustom: "",
  budgetRange: "",
  assetReadiness: [],
  deliverables: [],
  definitionOfDone: "",
  revisionModel: "",
  revisionCount: "",
  revisionTimebox: "",
  timelineTemplate: "",
  timelineStartDate: "",
  timelineEndDate: "",
  assetDeadline: "",
}

const TOTAL_STEPS = 9

export function BlakeFlow() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<BlakeFormData>(initialData)

  function updateFormData(updates: Partial<BlakeFormData>) {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  function nextStep() {
    setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS - 1))
  }

  function prevStep() {
    setCurrentStep((prev) => Math.max(prev - 1, 0))
  }

  function reset() {
    setFormData(initialData)
    setCurrentStep(0)
  }

  const stepProps = {
    formData,
    onUpdate: updateFormData,
    onNext: nextStep,
    onPrev: prevStep,
    totalSteps: TOTAL_STEPS,
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[680px] px-4 py-16 sm:px-6 sm:py-20">
        {currentStep === 0 && <Step0 {...stepProps} step={currentStep} />}
        {currentStep === 1 && <Step1 {...stepProps} step={currentStep} />}
        {currentStep === 2 && <Step2 {...stepProps} step={currentStep} />}
        {currentStep === 3 && <Step3 {...stepProps} step={currentStep} />}
        {currentStep === 4 && <Step4 {...stepProps} step={currentStep} />}
        {currentStep === 5 && <Step5 {...stepProps} step={currentStep} />}
        {currentStep === 6 && <Step6 {...stepProps} step={currentStep} />}
        {currentStep === 7 && <Step7 {...stepProps} step={currentStep} />}
        {currentStep === 8 && (
          <Step8
            formData={formData}
            onPrev={prevStep}
            onReset={reset}
            step={currentStep}
            totalSteps={TOTAL_STEPS}
          />
        )}
      </div>
    </div>
  )
}
