# Blake v0 -- Product Requirements Document (PRD)

## Tagline

A calm alignment companion for client projects

------------------------------------------------------------------------

## 1. Overview

Blake is a minimal web-based alignment tool that helps designers and
clients define scope, expectations, commitments, and revision limits
before a project begins.

Blake does not manage tasks.\
Blake governs alignment.

Blake creates a neutral **Project Alignment Summary** that both parties
can reference during the project lifecycle.

v0 is built for personal use and small community testing.

------------------------------------------------------------------------

## 2. Problem Statement

Freelance designers and clients often experience friction due to:

-   Undefined scope\
-   Unclear priorities\
-   Infinite revisions\
-   Misaligned timelines\
-   Late asset delivery\
-   Emotional urgency\
-   Lack of documented agreements

These issues cause cognitive load, burnout, and miscommunication.

There is no neutral system guiding alignment.

------------------------------------------------------------------------

## 3. Product Vision

Blake acts as a neutral facilitator between designer and client.

It:

-   Clarifies commitments\
-   Defines scope\
-   Limits revisions\
-   Surfaces risk\
-   Documents expectations

Blake reduces emotional friction by externalizing agreements.

------------------------------------------------------------------------

## 4. Goals (v0)

### Primary Goal

Create a structured **Project Alignment Summary** before project start.

### Secondary Goals

-   Reduce re-explaining scope\
-   Reduce emotional negotiation\
-   Make boundaries neutral\
-   Test if structure alone reduces friction

### Non-Goals (v0)

-   Task management\
-   Real-time integrations\
-   Email tracking\
-   Automation\
-   AI dependency\
-   Payments

------------------------------------------------------------------------

## 5. Target User (v0)

### Primary

Freelance UI/UX designers working with early-stage founders or web
clients.

### Secondary

Personal workflow validation.

------------------------------------------------------------------------

## 6. Core User Flow

### Step 0 -- Start

-   Project name (optional)\
-   Project type\
-   Role (Designer / Client)

### Step 1 -- Commitments & Priority

User selects: - Priority level\
- Time availability per week\
- Expected response time

### Step 2 -- Project Stage

User selects: - Clarify\
- Scope\
- Wireframe\
- Visual Design\
- Build\
- QA\
- Ship

### Step 3 -- Scope Definition

User defines: - Must-have (max 5)\
- Should-have (max 5)\
- Later (max 5)

Optional: - Budget range\
- Asset readiness checkboxes

### Step 4 -- Deliverables

User selects: - Deliverables (checkbox list)\
- Definition of done (radio select)

### Step 5 -- Revisions Model

User selects: - Revision count OR time-box model

### Step 6 -- Timeline

User selects: - Timeline template OR custom dates\
- Asset deadlines

### Step 7 -- Risk Analysis

System flags: - Low priority + short deadline\
- Missing assets\
- Slow response time\
- Overloaded Must-have list

### Step 8 -- Alignment Summary

System generates a structured summary including:

-   Project stage\
-   Scope (Must / Should / Later)\
-   Deliverables\
-   Definition of done\
-   Revision model\
-   Timeline\
-   Commitments\
-   Risk flags\
-   Change request protocol

User can: - Copy Markdown\
- Download file\
- Share later (future)

------------------------------------------------------------------------

## 7. Functional Requirements

### Must Have (v0)

-   Multi-step form flow\
-   Local state storage\
-   Structured summary generation\
-   Risk flag logic engine\
-   Copy to clipboard\
-   Clean minimal UI\
-   Neutral tone

### Should Have

-   Save to localStorage\
-   Reset project\
-   Light/dark mode\
-   Download as .md file

### Future (Not v0)

-   PDF export\
-   Shareable link\
-   Multi-user mode\
-   AI suggestions\
-   Integrations

------------------------------------------------------------------------

## 8. UX Principles

Blake should feel:

-   Calm\
-   Minimal\
-   Structured\
-   Not overwhelming\
-   Not corporate\
-   Not playful

Visual tone: Neutral UI.\
Whitespace.\
Clear stages.\
No gamification.

------------------------------------------------------------------------

## 9. Technical Requirements (v0)

Recommended stack: - Next.js\
- shadcn/ui\
- Tailwind\
- Local state only\
- No authentication\
- No database\
- No API dependency

Architecture: Single-page flow with step navigation.\
All data stored in memory or localStorage.

------------------------------------------------------------------------

## 10. Success Metrics

v0 is successful if:

-   Used on 2--3 real projects\
-   Reduces scope friction\
-   Reduces emotional negotiation\
-   Makes difficult conversations easier\
-   Lowers cognitive load

------------------------------------------------------------------------

## 11. Risks

-   Overbuilding before testing\
-   Adding AI too early\
-   Turning into a PM tool\
-   Losing clarity

Mitigation: Ship minimal.\
Use immediately.

------------------------------------------------------------------------

## 12. Future Vision

Blake could evolve into:

-   AI-powered requirement shaping\
-   Scope creep detection\
-   Commitment health scoring\
-   Client onboarding SaaS\
-   Designer operating system

But v0 focuses strictly on alignment.
