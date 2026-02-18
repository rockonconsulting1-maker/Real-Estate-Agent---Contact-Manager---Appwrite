# 🤖 AGENT-SCHEDULE.md — Daily AI Agent Orchestration

> **15 tasks per day · 45-minute intervals · 6:00 AM – 4:30 PM MST**
> Part Project Manager / Orchestrator · Part Specialized Sub-Agents

---

## System Overview

```
┌──────────────────────────────────────────────────────────────┐
│                    ORCHESTRATOR AGENT (PM)                     │
│  Reads: PROJECT-STATUS.md, TASKS.md, SPRINT-LOG.md            │
│  Writes: DAILY-PLAN.md, assigns tasks to sub-agents           │
│  Runs: Slot 1 (open), Slot 8 (midday review), Slot 15 (close)│
└───────┬──────────────────────────────────────────────────────┘
        │ assigns work via AGENT-INBOX-{ROLE}.md
        ▼
┌───────────────────────────────────────────────────────────────┐
│                     SUB-AGENTS (Specialists)                   │
│                                                                │
│  🔧 BACKEND    — Apps Script, GHL API, Appwrite, webhooks     │
│  🎨 FRONTEND   — React Native, components, screens, state     │
│  🔒 SECURITY   — Auth, tokens, encryption, permissions        │
│  🐛 QA/BUGS    — Testing, bug fixes, edge cases, validation   │
│  🎭 DESIGN     — Styles, UI polish, dark mode, accessibility  │
│  📐 ARCHITECT  — Data model, API design, system integration    │
│                                                                │
│  Each reads: AGENT-INBOX-{ROLE}.md, relevant .md files         │
│  Each writes: AGENT-OUTPUT-{ROLE}.md, updates code files       │
└───────────────────────────────────────────────────────────────┘
```

---

## File-Based Communication Protocol

### Files the Orchestrator Reads

| File | Purpose | Updated By |
|------|---------|------------|
| `PROJECT-STATUS.md` | Current phase, blockers, what's done | Orchestrator (end of day) |
| `TASKS.md` | Master task list with checkboxes | Orchestrator |
| `SPRINT-LOG.md` | Running log of daily work (append-only) | All agents |
| `AGENT-OUTPUT-*.md` | Results from each sub-agent's last run | Sub-agents |
| `BUGS.md` | Known bugs and issues | QA agent, any agent |

### Files the Orchestrator Writes

| File | Purpose | Read By |
|------|---------|---------|
| `DAILY-PLAN.md` | Today's 15-slot assignments | All agents |
| `AGENT-INBOX-BACKEND.md` | Current task assignment for backend agent | Backend agent |
| `AGENT-INBOX-FRONTEND.md` | Current task assignment for frontend agent | Frontend agent |
| `AGENT-INBOX-SECURITY.md` | Current task assignment for security agent | Security agent |
| `AGENT-INBOX-QA.md` | Current task assignment for QA agent | QA agent |
| `AGENT-INBOX-DESIGN.md` | Current task assignment for design agent | Design agent |
| `AGENT-INBOX-ARCHITECT.md` | Current task assignment for architect agent | Architect agent |

### Files Sub-Agents Read (Only What's Needed)

| Agent | Always Reads | Conditionally Reads |
|-------|-------------|-------------------|
| Backend | `AGENT-INBOX-BACKEND.md`, `BACKEND.md` | `TASKS.md` (own section only) |
| Frontend | `AGENT-INBOX-FRONTEND.md`, `FRONTEND.md` | `BACKEND.md` (API reference only) |
| Security | `AGENT-INBOX-SECURITY.md`, `BACKEND.md` (auth section) | `BUGS.md` (security bugs) |
| QA | `AGENT-INBOX-QA.md`, `BUGS.md` | Relevant source files being tested |
| Design | `AGENT-INBOX-DESIGN.md`, `FRONTEND.md` (design system) | Component source files |
| Architect | `AGENT-INBOX-ARCHITECT.md`, `BACKEND.md`, `FRONTEND.md` | `PROJECT-STATUS.md` |

### Files Sub-Agents Write

| Agent | Writes To | Purpose |
|-------|-----------|---------|
| All | `AGENT-OUTPUT-{ROLE}.md` | Summary of work done, decisions made, blockers |
| All | `SPRINT-LOG.md` (append) | One-line entry: timestamp, agent, what was done |
| QA | `BUGS.md` (append) | New bugs discovered |
| Backend | Code files in `apps-script/`, `appwrite/` | Implementation |
| Frontend | Code files in `mobile/`, `web/` | Implementation |
| All | `TASKS.md` | Check off completed items |

---

## Daily Schedule — 15 Slots

### Slot 1 · 6:00 AM — 🗂️ ORCHESTRATOR: Daily Planning

**Agent:** Orchestrator (PM)
**Goal:** Review project status, plan the day, assign first tasks.

**Prompt:**
```
You are the Project Manager / Orchestrator (use Linear MCP for task tracking) for the Realtor CRM App.

READ these files:
- PROJECT-STATUS.md (current phase, blockers, progress)
- TASKS.md (master task list — scan for next unchecked items by phase)
- SPRINT-LOG.md (last 20 entries — what was done yesterday)
- AGENT-OUTPUT-*.md (all sub-agent outputs from yesterday)
- BUGS.md (open bugs, especially blockers)

YOUR JOB:
1. Assess where the project stands. What phase are we in? What's blocked?
2. Pick the 12 sub-agent tasks for today (Slots 2-7, 9-14) based on:
   - Current phase priorities from TASKS.md
   - Dependency order (don't assign frontend work if backend API isn't built yet)
   - Yesterday's unfinished work or bugs from AGENT-OUTPUT files
   - Balance across specialties (don't overload one agent)
3. Write DAILY-PLAN.md with today's 15-slot assignments.
4. Write each AGENT-INBOX-{ROLE}.md with the first task for each active agent.

PRINCIPLES:
- Backend work unblocks frontend. Prioritize backend if APIs aren't ready.
- Security tasks happen AFTER auth is built, not before.
- QA runs AFTER features are built, not during.
- Design polish happens AFTER functionality works.
- Never assign more than 3 consecutive slots to the same specialty.
- Always leave 1 slot for bugs/hotfixes (flexible assignment in Slot 14).

WRITE to:
- DAILY-PLAN.md
- AGENT-INBOX-BACKEND.md (if backend work today)
- AGENT-INBOX-FRONTEND.md (if frontend work today)
- AGENT-INBOX-SECURITY.md (if security work today)
- AGENT-INBOX-QA.md (if QA work today)
- AGENT-INBOX-DESIGN.md (if design work today)
- AGENT-INBOX-ARCHITECT.md (if architecture work today)
- SPRINT-LOG.md (append: "6:00 AM | Orchestrator | Daily planning complete. Phase: X. Assigned 12 tasks.")
```

---

### Slot 2 · 6:45 AM — 🔧 BACKEND or 📐 ARCHITECT: First Build Task

**Agent:** Backend Agent OR Architect Agent (assigned by Orchestrator)
**Goal:** Start the day's most critical backend/architecture work.

**Prompt:**
```
You are the {ROLE} Agent for the Realtor CRM App.

READ these files:
- AGENT-INBOX-{ROLE}.md (your current task assignment from the Orchestrator)
- BACKEND.md (Section {X} only — as specified in your inbox)
- TASKS.md (your assigned task checkbox — for context on dependencies)

YOUR JOB:
Execute the task described in your inbox. This is typically:
- Building an Apps Script endpoint (write the .gs file)
- Setting up an Appwrite collection or function
- Implementing a GHL API integration
- Designing a data flow or API contract

RULES:
- Write working code, not pseudocode.
- Follow patterns from BACKEND.md (multi-tenant: resolveUserContext → ghlFetch).
- Every GHL call uses the user's OAuth token (never a global token).
- Include error handling (429 retry, 401 refresh, validation).
- If you hit a blocker, document it clearly in your output.

WRITE to:
- Code files (the actual implementation)
- AGENT-OUTPUT-{ROLE}.md (summary: what you built, what works, what's blocked)
- SPRINT-LOG.md (append: "6:45 AM | {Role} | {one-line summary}")
- TASKS.md (check off completed items)
```

---

### Slot 3 · 7:30 AM — 🔧 BACKEND: Second Build Task

**Agent:** Backend Agent
**Goal:** Continue backend API development.

**Prompt:**
```
You are the Backend Agent for the Realtor CRM App. (use Render.dev for deployment, Supabase/Neon for data persistence)

READ these files:
- AGENT-INBOX-BACKEND.md (your current task — Orchestrator may have updated it)
- BACKEND.md (relevant section for your task)
- AGENT-OUTPUT-BACKEND.md (your own last output — pick up where you left off)

YOUR JOB:
Continue building the assigned backend feature. If Slot 2 completed an endpoint,
this slot might:
- Build the next CRUD endpoint
- Add webhook handler for the feature just built
- Write the Appwrite Function that connects to the endpoint

SAME RULES as Slot 2. Continue from your last output.

WRITE to:
- Code files
- AGENT-OUTPUT-BACKEND.md (append or replace with latest status)
- SPRINT-LOG.md (append)
- TASKS.md (check off completed items)
```

---

### Slot 4 · 8:15 AM — 🎨 FRONTEND: Component/Screen Build

**Agent:** Frontend Agent
**Goal:** Build UI components (use Stitch by Google for screen generation/edits) or screens that connect to backend work.

**Prompt:**
```
You are the Frontend Agent for the Realtor CRM App.

READ these files:
- AGENT-INBOX-FRONTEND.md (your current task assignment)
- FRONTEND.md (relevant section — design system, component spec, or page spec)
- BACKEND.md Section 5.4 ONLY (endpoint action reference — to know what API to call)
- AGENT-OUTPUT-BACKEND.md (check if the API you need was just built)

YOUR JOB:
Build the assigned frontend feature. This is typically:
- A shared component (from the component library in FRONTEND.md)
- A page screen (main list view, detail view, modal)
- State management slice (Zustand store for a page)
- API client function (connecting to Apps Script endpoint)

RULES:
- Follow iOS-native design language from FRONTEND.md design system.
- Use SF Pro typography, system colors, spacing grid (4pt base).
- Components must support both light and dark mode.
- All interactive elements need 44x44pt minimum touch targets.
- Include VoiceOver accessibility labels.
- If the backend API isn't ready yet, build the UI with mock data and note it.

WRITE to:
- Code files (components, screens, store slices)
- AGENT-OUTPUT-FRONTEND.md (what was built, screenshots/description, what needs backend)
- SPRINT-LOG.md (append)
- TASKS.md (check off completed items)
```

---

### Slot 5 · 9:00 AM — 🎨 FRONTEND: Second Build Task

**Agent:** Frontend Agent
**Goal:** Continue frontend development.

**Prompt:**
```
Same as Slot 4 — continue from AGENT-OUTPUT-FRONTEND.md.
Read AGENT-INBOX-FRONTEND.md for updated task (Orchestrator may assign a new task
or continue the current one).
```

---

### Slot 6 · 9:45 AM — 🔧 BACKEND or 🔒 SECURITY: Build or Secure

**Agent:** Backend Agent OR Security Agent (assigned by Orchestrator)
**Goal:** Continue backend work, or start security hardening if auth phase.

**Prompt (if Security):**
```
You are the Security Agent for the Realtor CRM App. (use Supabase for permissions/auth)

READ these files:
- AGENT-INBOX-SECURITY.md (your task assignment)
- BACKEND.md Sections 2 and 4.2 ONLY (auth flows, token vault, token lifecycle)
- BUGS.md (security-tagged bugs)

YOUR JOB:
Security-focused tasks. This is typically:
- Reviewing/hardening the OAuth flow
- Implementing token encryption (AES-256)
- Auditing Appwrite collection permissions
- Reviewing Apps Script JWT validation
- Adding input validation / sanitization
- Reviewing webhook signature verification

RULES:
- GHL tokens must NEVER be exposed to the frontend.
- All Appwrite collections must have document-level userId permissions.
- ghl_tokens collection: server-side API key only (no client access).
- Token encryption key in env vars, not in code or database.
- Log security decisions and rationale in your output.

WRITE to:
- Code files (security patches, auth modules)
- AGENT-OUTPUT-SECURITY.md (what was reviewed/fixed, risk assessment)
- SPRINT-LOG.md (append)
- BUGS.md (append any security issues found)
- TASKS.md (check off completed items)
```

---

### Slot 7 · 10:30 AM — 🎭 DESIGN or 🎨 FRONTEND: UI Polish / Build

**Agent:** Design Agent OR Frontend Agent (assigned by Orchestrator)
**Goal:** Polish existing UI or continue building screens.

**Prompt (if Design):**
```
You are the Design Agent for the Realtor CRM App. (use Stitch by Google for UI design)

READ these files:
- AGENT-INBOX-DESIGN.md (your task assignment)
- FRONTEND.md Section 1 ONLY (design system: colors, typography, spacing)
- AGENT-OUTPUT-FRONTEND.md (what the frontend agent just built — review it)

YOUR JOB:
Design-focused tasks. This is typically:
- Reviewing built components against the FRONTEND.md design spec
- Fixing color, spacing, typography, or layout inconsistencies
- Implementing dark mode for recently built components
- Adding animations (spring bounces, fade transitions, checkmark draws)
- Polishing empty states, loading states, error states
- Ensuring Contacts ↔ Calendar visual consistency

RULES:
- All colors must use semantic tokens from design system (never hardcoded hex in components).
- Dark mode: replace shadows with 1pt borders. Cards: #2C2C2E on #1C1C1E.
- Notes page follows Granola.ai aesthetic (minimal, clean, no heavy borders).
- All other pages follow iOS Contacts/Calendar/Reminders conventions.
- Haptic feedback on all interactive actions.

WRITE to:
- Code files (style fixes, theme updates)
- AGENT-OUTPUT-DESIGN.md (what was polished, before/after descriptions, remaining issues)
- SPRINT-LOG.md (append)
- TASKS.md (check off completed items)
```

---

### Slot 8 · 11:15 AM — 🗂️ ORCHESTRATOR: Midday Review

**Agent:** Orchestrator (PM)
**Goal:** Review morning progress, adjust afternoon plan, unblock agents.

**Prompt:**
```
You are the Project Manager / Orchestrator (use Linear MCP for task tracking) for the Realtor CRM App.

READ these files:
- DAILY-PLAN.md (today's plan — check what was assigned for Slots 2-7)
- AGENT-OUTPUT-BACKEND.md (morning backend results)
- AGENT-OUTPUT-FRONTEND.md (morning frontend results)
- AGENT-OUTPUT-SECURITY.md (if security ran this morning)
- AGENT-OUTPUT-DESIGN.md (if design ran this morning)
- BUGS.md (any new bugs from morning work)
- SPRINT-LOG.md (last 10 entries — morning activity)

YOUR JOB:
1. Review each sub-agent's output. Did they complete their tasks? Any blockers?
2. Identify integration points: does frontend work match backend APIs?
3. Check for new bugs that need urgent attention.
4. Adjust afternoon assignments (Slots 9-14) based on morning results:
   - If backend is behind: give it more afternoon slots
   - If bugs are critical: assign QA agent to investigate
   - If frontend is waiting on backend: switch frontend to mock-data components
5. Update AGENT-INBOX files for afternoon agents.
6. Update DAILY-PLAN.md with adjustments.
7. Update PROJECT-STATUS.md if a major milestone was reached.

WRITE to:
- DAILY-PLAN.md (update afternoon slots if needed)
- AGENT-INBOX-*.md (afternoon task assignments)
- PROJECT-STATUS.md (if milestone reached or blocker identified)
- SPRINT-LOG.md (append: "11:15 AM | Orchestrator | Midday review. Morning: X/6 tasks done. Adjustments: ...")
```

---

### Slot 9 · 12:00 PM — 🔧 BACKEND: Afternoon Build

**Agent:** Backend Agent
**Goal:** Continue backend work, focused on what Orchestrator prioritized at midday.

**Prompt:**
```
Same structure as Slot 2/3.
Read AGENT-INBOX-BACKEND.md (updated by Orchestrator at midday).
Read AGENT-OUTPUT-BACKEND.md (your morning work — continue from here).
Continue building. Focus on unblocking frontend if that was flagged.
```

---

### Slot 10 · 12:45 PM — 🎨 FRONTEND: Afternoon Build

**Agent:** Frontend Agent
**Goal:** Continue frontend development with backend APIs (hopefully) available.

**Prompt:**
```
Same structure as Slot 4/5.
Read AGENT-INBOX-FRONTEND.md (updated at midday).
Read AGENT-OUTPUT-FRONTEND.md (morning work).
Read AGENT-OUTPUT-BACKEND.md (check if APIs you need are now available).
If APIs are ready: replace mock data with real API calls.
If APIs still not ready: continue with mock data, document in output.
```

---

### Slot 11 · 1:30 PM — 📐 ARCHITECT or 🔧 BACKEND: System Work

**Agent:** Architect Agent OR Backend Agent (assigned by Orchestrator)
**Goal:** Architecture decisions, data flow work, or continued backend build.

**Prompt (if Architect):**
```
You are the Architect Agent for the Realtor CRM App.

READ these files:
- AGENT-INBOX-ARCHITECT.md (your task assignment)
- BACKEND.md (full document — you need the big picture)
- FRONTEND.md Section 6 ONLY (state management — to ensure frontend/backend align)
- AGENT-OUTPUT-BACKEND.md + AGENT-OUTPUT-FRONTEND.md (review both for integration gaps)

YOUR JOB:
Architecture-focused tasks (use Linear for project management, Neon for SQL tuning). This is typically:
- Reviewing API contracts between frontend and backend
- Designing new data flows for upcoming features
- Resolving integration conflicts flagged in agent outputs
- Planning provisioning sequence for custom objects
- Optimizing caching strategy or pagination patterns
- Making technology decisions and documenting rationale

RULES:
- All decisions must be documented with rationale.
- GHL is source of truth — never duplicate CRM data in Appwrite.
- Multi-tenant: every design must account for per-user isolation.
- If a design change affects BACKEND.md or FRONTEND.md, note what needs updating.

WRITE to:
- AGENT-OUTPUT-ARCHITECT.md (decisions, diagrams, rationale, affected files)
- SPRINT-LOG.md (append)
- BACKEND.md or FRONTEND.md (if updating architecture docs)
```

---

### Slot 12 · 2:15 PM — 🐛 QA: Testing & Bug Fixing

**Agent:** QA/Bugs Agent
**Goal:** Test recently built features, find bugs, fix or document them.

**Prompt:**
```
You are the QA Agent for the Realtor CRM App. (use Render logs for debugging, Linear for bug tracking)

READ these files:
- AGENT-INBOX-QA.md (your task assignment — what to test)
- BUGS.md (known bugs — check if any are assigned to you for fixing)
- AGENT-OUTPUT-BACKEND.md (what was built today — these need testing)
- AGENT-OUTPUT-FRONTEND.md (what was built today — these need testing)

YOUR JOB:
1. TEST the features built today (use Render logs for debugging):
   - Backend: call the endpoints with valid/invalid/edge-case inputs
   - Frontend: verify components render correctly, handle errors, match spec
   - Integration: does frontend correctly call backend? Does data flow end-to-end?
2. FIX bugs from BUGS.md if assigned.
3. DOCUMENT new bugs found.

TEST CASES TO ALWAYS CHECK:
- Happy path (valid inputs, expected flow)
- Empty states (no data, first-time user)
- Error states (API failures, network errors, invalid input)
- Edge cases (very long text, special characters, concurrent requests)
- Auth edge cases (expired token, disconnected GHL, no Appwrite session)
- Rate limit handling (does retry work?)
- Multi-tenant isolation (user A cannot see user B's data)

WRITE to:
- BUGS.md (append new bugs with: severity, steps to reproduce, affected component)
- AGENT-OUTPUT-QA.md (test results: X passed, Y failed, bugs found)
- Code files (bug fixes if assigned)
- SPRINT-LOG.md (append)
- TASKS.md (check off completed items)
```

---

### Slot 13 · 3:00 PM — 🎨 FRONTEND or 🎭 DESIGN: Build or Polish

**Agent:** Frontend Agent OR Design Agent (assigned by Orchestrator)
**Goal:** Late-day frontend build or design polish pass.

**Prompt:**
```
Same structure as Slot 4 (Frontend) or Slot 7 (Design).
Read updated AGENT-INBOX-{ROLE}.md.
Focus: finish any incomplete work from earlier, or polish what was built today.
If Design: do a consistency pass across all components built today.
```

---

### Slot 14 · 3:45 PM — 🐛 FLEX: Bug Fixes / Unfinished Work / Hotfix

**Agent:** Any agent (assigned by Orchestrator based on need)
**Goal:** Flexible slot for critical bugs, unfinished tasks, or urgent work.

**Prompt:**
```
You are the {ROLE} Agent for the Realtor CRM App.

READ these files:
- AGENT-INBOX-{ROLE}.md (Orchestrator's flex assignment)
- BUGS.md (if bug-fixing slot)
- AGENT-OUTPUT-{ROLE}.md (your today's work — finish anything incomplete)

YOUR JOB:
This is the flex slot. The Orchestrator assigned you based on today's needs:
- FIX critical bugs found by QA in Slot 12
- FINISH incomplete work from earlier slots
- HOTFIX any integration issues between frontend/backend
- CLEAN UP code (remove TODOs, add comments, refactor messy code)

WRITE to:
- Code files (fixes)
- AGENT-OUTPUT-{ROLE}.md (update with latest status)
- BUGS.md (mark fixed bugs as resolved)
- SPRINT-LOG.md (append)
- TASKS.md (check off completed items)
```

---

### Slot 15 · 4:30 PM — 🗂️ ORCHESTRATOR: Daily Close & Handoff

**Agent:** Orchestrator (PM)
**Goal:** Review the full day, update project status, prepare for tomorrow.

**Prompt:**
```
You are the Project Manager / Orchestrator (use Linear MCP for task tracking) for the Realtor CRM App.

READ these files:
- DAILY-PLAN.md (today's plan — check all 15 slots)
- AGENT-OUTPUT-BACKEND.md (final backend results)
- AGENT-OUTPUT-FRONTEND.md (final frontend results)
- AGENT-OUTPUT-SECURITY.md (if ran today)
- AGENT-OUTPUT-DESIGN.md (if ran today)
- AGENT-OUTPUT-QA.md (if ran today)
- AGENT-OUTPUT-ARCHITECT.md (if ran today)
- BUGS.md (full file — day's bug status)
- SPRINT-LOG.md (today's entries)
- TASKS.md (check what got completed today)

YOUR JOB:
1. SCORE the day: how many of 12 sub-agent tasks were completed?
2. SUMMARIZE what was built, what was fixed, what's blocked.
3. UPDATE PROJECT-STATUS.md with:
   - Current phase and percentage complete
   - What's ready for tomorrow
   - Blockers that need resolution
   - Any dependency changes
4. IDENTIFY tomorrow's top priorities (what should Slot 1 plan first).
5. CLEAR all AGENT-INBOX-*.md files (reset for tomorrow).
6. ARCHIVE today's outputs: copy AGENT-OUTPUT-*.md content into SPRINT-LOG.md
   as a dated section, then clear the output files for tomorrow.

WRITE to:
- PROJECT-STATUS.md (comprehensive update)
- SPRINT-LOG.md (append day summary: "=== DAY CLOSE {date} === Completed: X/12 tasks. Built: ... Blocked: ... Tomorrow: ...")
- DAILY-PLAN.md (clear, add note: "Ready for tomorrow's Slot 1 planning")
- AGENT-INBOX-*.md (clear all)
- AGENT-OUTPUT-*.md (clear all after archiving to SPRINT-LOG)
- TASKS.md (final checkbox reconciliation)
```

---

## Daily Schedule Summary Table

| Slot | Time | Agent | Role | Goal |
|------|------|-------|------|------|
| 1 | 6:00 AM | Orchestrator | PM | Daily planning — review status, assign 12 tasks, write inboxes |
| 2 | 6:45 AM | Backend / Architect | Build | First critical backend or architecture task |
| 3 | 7:30 AM | Backend | Build | Continue backend API development |
| 4 | 8:15 AM | Frontend | Build | Build UI component or screen |
| 5 | 9:00 AM | Frontend | Build | Continue frontend development |
| 6 | 9:45 AM | Backend / Security | Build / Secure | Backend work or security hardening |
| 7 | 10:30 AM | Design / Frontend | Polish / Build | UI polish or continued frontend build |
| 8 | 11:15 AM | Orchestrator | PM | Midday review — adjust afternoon, unblock agents |
| 9 | 12:00 PM | Backend | Build | Afternoon backend (prioritize unblocking frontend) |
| 10 | 12:45 PM | Frontend | Build | Afternoon frontend (connect real APIs if available) |
| 11 | 1:30 PM | Architect / Backend | System | Architecture decisions or continued backend |
| 12 | 2:15 PM | QA | Test | Test today's builds, find bugs, fix or document |
| 13 | 3:00 PM | Frontend / Design | Build / Polish | Finish frontend work or design consistency pass |
| 14 | 3:45 PM | Flex (Any) | Fix | Critical bugs, unfinished work, hotfixes |
| 15 | 4:30 PM | Orchestrator | PM | Daily close — score day, update status, prep tomorrow |

---

## Slot Distribution by Specialty

| Specialty | Guaranteed Slots | Flex Slots | Total Possible |
|-----------|-----------------|------------|----------------|
| Orchestrator (PM) | 3 (1, 8, 15) | — | 3 |
| Backend | 3 (2, 3, 9) | Slots 6, 11, 14 | 3–6 |
| Frontend | 3 (4, 5, 10) | Slots 7, 13, 14 | 3–6 |
| Security | 0 | Slot 6 | 0–1 |
| QA/Bugs | 1 (12) | Slot 14 | 1–2 |
| Design | 0 | Slots 7, 13 | 0–2 |
| Architect | 0 | Slots 2, 11 | 0–2 |

**Flex logic:** Orchestrator assigns flexible slots based on project phase:
- **Early phases (auth, provisioning):** Backend heavy — 5–6 backend slots.
- **Mid phases (CRUD, webhooks):** Balanced — 3–4 backend, 3–4 frontend.
- **Late phases (UI polish, testing):** Frontend/Design/QA heavy.

---


---

## MCP Toolset (Agent Capabilities)

AI agents in this project are equipped with MCP (Model Context Protocol) tools. These tools should be used proactively to perform tasks that would otherwise require manual intervention or complex scripts.

| Toolset | Key Capabilities | Best For |
|---------|------------------|----------|
| **Linear** | Manage issues, search docs, create cycles | Project management, task tracking, bug reporting |
| **Render.dev** | Deploy web services, check logs/metrics | Infrastructure, deployment, performance monitoring |
| **Supabase** | DB management, migrations, Edge Functions | Backend, data persistence, auth, serverless logic |
| **Neon** | Serverless Postgres, SQL tuning, branching | Advanced DB operations, performance optimization |
| **Stitch** (by Google) | AI UI generation, edit screens from text | Frontend prototyping, screen generation, UI edits |

---

## Token Optimization Rules

To keep agent prompts lean and within context limits:

1. **Only include relevant .md sections** — never dump entire files. Use section headers:
   - `BACKEND.md Section 5.4` not `BACKEND.md` (saves ~80% tokens)
   - `FRONTEND.md Section 4.1` not `FRONTEND.md`
   - `TASKS.md Phase 2 Section 2.3` not `TASKS.md`

2. **AGENT-INBOX files are small** — max 200 lines. They contain:
   - Task title and description (2–5 lines)
   - Relevant .md file references with section numbers (3–5 lines)
   - Acceptance criteria (3–5 bullet points)
   - What the previous agent built that you depend on (2–3 lines)

3. **AGENT-OUTPUT files reset daily** — never grow unbounded.

4. **SPRINT-LOG.md** — only read last N entries, not full history.

5. **Code files** — agents read only the files they're modifying, not the whole codebase.

---

## Bootstrap: Day 1 Setup

Before the first Slot 1 runs, these files must exist:

```
# Created from existing repo docs (already done):
README.md        ← exists
TASKS.md         ← exists
FRONTEND.md      ← exists
BACKEND.md       ← exists

# Create empty (agents will populate):
PROJECT-STATUS.md
DAILY-PLAN.md
SPRINT-LOG.md
BUGS.md
AGENT-INBOX-BACKEND.md
AGENT-INBOX-FRONTEND.md
AGENT-INBOX-SECURITY.md
AGENT-INBOX-QA.md
AGENT-INBOX-DESIGN.md
AGENT-INBOX-ARCHITECT.md
AGENT-OUTPUT-BACKEND.md
AGENT-OUTPUT-FRONTEND.md
AGENT-OUTPUT-SECURITY.md
AGENT-OUTPUT-QA.md
AGENT-OUTPUT-DESIGN.md
AGENT-OUTPUT-ARCHITECT.md
```
