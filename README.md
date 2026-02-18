# 🏠 Realtor CRM App

**A mobile-first Lead, Contact, Client, Calendar, Task & Notes Manager for Real Estate Agents — powered by GoHighLevel, Google Apps Script, and Appwrite.**

---

## Overview

Realtor CRM is a multi-tenant application where each user (realtor/agent) connects their own GoHighLevel sub-account. The app provides a polished iOS-native experience for managing the full real estate client lifecycle — from lead capture through closing — with AI-powered note enhancement, voice-to-text, and a contextual AI assistant.

### Core Pages

| Page | Purpose |
|------|---------|
| **Leads** | Prospecting & nurturing potential clients. Search, filter by temperature (Hot/Warm/Cold), prioritize with AI. |
| **Contacts** | SOI, vendors, other agents, referral sources. iOS Contacts-style alphabetical index. |
| **Clients** | Active & past transaction clients. List + Kanban pipeline view with drag-and-drop. |
| **Calendar** | Showings, meetings, follow-ups. List/Day/Week/Month views. Identical layout to Contacts for familiarity. |
| **Tasks** | To-dos, follow-ups, action items. Apple Reminders-inspired with checkboxes and swipe-to-complete. |
| **Notes** | AI-enhanced note-taking (Granola.ai style). Voice-to-text. Templates. AI sidebar suggestions. |

### Additional Features

- **AI Assistant** — Persistent floating orb on every page. Text + voice chat. Context-aware queries across all CRM data.
- **Documents** — Upload, preview, and manage contracts, disclosures, inspection reports.
- **Conversations** — Unified SMS, Email, WhatsApp, call log threads per contact.
- **Voice-to-Text** — Record voice notes, auto-transcribe, save as GHL notes.
- **Voice-to-Voice AI** — Speak to the AI assistant, get spoken responses.

---

## AI Agent Infrastructure

AI agents working on this repository have access to a suite of MCP (Model Context Protocol) tools to assist in development, project management, and UI design.

### Available MCP Tools

| Platform | Purpose | Tools |
|----------|---------|-------|
| **Linear** | Project Management | `linear_*` (Manage issues, cycles, teams) |
| **Render.dev** | Cloud Infrastructure | `render_*` (Manage services, deploys, logs, metrics) |
| **Supabase** | Backend/Database | `supabase_*` (Manage databases, SQL, Edge Functions) |
| **Neon** | Serverless Postgres | `neon_*` (Manage projects, branches, SQL tuning) |
| **Stitch** (by Google) | UI Generation | `stitch_*` (Generate screens from text, edit UI) |

Agents should proactively use these tools for tasks such as tracking progress in Linear, deploying to Render, or generating UI components with Stitch.

---

## Architecture

```
┌─────────────────────────────────────────────────┐
│           FRONTEND (Mobile / Web / Desktop)      │
│         React Native  ·  Next.js PWA             │
└──────────────────────┬──────────────────────────┘
                       │ Appwrite JWT
                       ▼
┌──────────────────────────────────────────────────┐
│         APPS SCRIPT MIDDLEWARE (Serverless)        │
│   Resolves user → GHL token → proxies all calls   │
└───────┬──────────────────┬───────────────────────┘
        │                  │
        ▼                  ▼
┌───────────────┐  ┌───────────────────┐
│  GHL CRM API  │  │     APPWRITE      │
│  (per-user    │  │  Auth · Token     │
│  sub-account) │  │  Vault · Storage  │
│               │  │  Realtime · Fns   │
└───────────────┘  └───────────────────┘
```

### Multi-Tenant Model

- **Each user = own GHL sub-account.** Data is fully isolated.
- **GHL Marketplace App** registered with OAuth 2.0 flow.
- **Two auth paths:** Appwrite Auth first → connect GHL, or GHL Marketplace install first → auto-create Appwrite account.
- **Token vault:** Per-user encrypted GHL OAuth tokens stored in Appwrite.
- **Apps Script** resolves user identity on every request and uses their specific GHL token.

### Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React Native (mobile) / Next.js (web) | iOS-native UI, cross-platform |
| Middleware | Google Apps Script (Web Apps) | API proxy, webhooks, business logic, cron |
| Core Database | GoHighLevel CRM API | Contacts, opportunities, calendar, tasks, notes, conversations |
| Supplemental | Appwrite (Cloud or self-hosted) | Auth, token vault, file storage, realtime, AI logs, functions |
| AI | OpenAI / Claude API | Note enhancement, assistant, summarization |
| Voice | Google Speech-to-Text / TTS | Voice notes, voice-to-voice AI |

---

## Project Structure

```
realtor-crm/
├── README.md                    # This file
├── TASKS.md                     # Implementation task breakdown
├── FRONTEND.md                  # Detailed frontend architecture & components
├── BACKEND.md                   # Detailed backend architecture & API reference
├── docs/
│   ├── backend-plan-v2.docx     # Full backend architecture document
│   ├── frontend-breakdown.docx  # Full frontend breakdown document
│   └── design-spec.pdf          # Original design specification
├── apps-script/                 # Google Apps Script project
│   ├── GHL.gs                   # GHL API wrapper (multi-tenant)
│   ├── Auth.gs                  # JWT validation, user context resolution
│   ├── Cache.gs                 # CacheService + Sheets-based caching
│   ├── api-leads.gs             # Leads endpoint handler
│   ├── api-contacts.gs          # Contacts endpoint handler
│   ├── api-clients.gs           # Clients endpoint handler
│   ├── api-calendar.gs          # Calendar endpoint handler
│   ├── api-tasks.gs             # Tasks endpoint handler
│   ├── api-notes.gs             # Notes endpoint handler
│   ├── api-conversations.gs     # Conversations endpoint handler
│   ├── api-pipeline.gs          # Pipeline/opportunities handler
│   ├── api-properties.gs        # Custom objects handler
│   ├── api-documents.gs         # Documents handler
│   ├── api-dashboard.gs         # Dashboard aggregation
│   ├── api-search.gs            # Global search
│   ├── api-ai.gs                # AI assistant proxy
│   ├── api-auth.gs              # OAuth callback handler (alternate)
│   ├── webhook-receiver.gs      # GHL webhook demuxer
│   └── provisioning.gs          # Sub-account setup
├── appwrite/
│   ├── functions/
│   │   ├── handleGhlOAuthCallback/
│   │   ├── refreshGhlTokens/
│   │   ├── provisionSubAccount/
│   │   ├── processVoiceAudio/
│   │   ├── aiChatHandler/
│   │   ├── pushNotification/
│   │   └── dailyDigest/
│   ├── collections.json         # Database schema definitions
│   └── buckets.json             # Storage bucket configs
├── mobile/                      # React Native app
│   ├── src/
│   │   ├── components/          # Shared UI components
│   │   ├── screens/             # Page screens
│   │   ├── navigation/          # Tab + stack navigation
│   │   ├── store/               # Zustand state management
│   │   ├── api/                 # API client layer
│   │   ├── hooks/               # Custom React hooks
│   │   └── utils/               # Helpers, formatters
│   └── ...
└── web/                         # Next.js web app
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── store/
    │   └── api/
    └── ...
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- GHL Agency account with sub-account(s)
- GHL Marketplace App (client_id + client_secret)
- Appwrite Cloud account (or self-hosted instance)
- Google account for Apps Script
- OpenAI or Anthropic API key (for AI features)
- Google Cloud project with Speech-to-Text + Text-to-Speech APIs enabled

### Environment Variables

```bash
# GHL Marketplace App
GHL_CLIENT_ID=your_marketplace_app_client_id
GHL_CLIENT_SECRET=your_marketplace_app_client_secret
GHL_REDIRECT_URI=https://your-domain.com/auth/ghl/callback

# Appwrite
APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
APPWRITE_PROJECT_ID=your_project_id
APPWRITE_API_KEY=your_server_api_key
APPWRITE_DATABASE_ID=crm

# Apps Script (set as Script Properties)
# GHL_CLIENT_ID, GHL_CLIENT_SECRET (same as above)
# APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID, APPWRITE_API_KEY
# TOKEN_ENCRYPTION_KEY (AES-256 key for token encryption)

# AI
OPENAI_API_KEY=your_key
# or ANTHROPIC_API_KEY=your_key

# Google Cloud (for voice features)
GOOGLE_SPEECH_API_KEY=your_key
GOOGLE_TTS_API_KEY=your_key
```

### Setup Steps

1. **Register GHL Marketplace App** — Create app in GHL Marketplace Developer portal. Set redirect URI, webhook URL, and request all required scopes.
2. **Set up Appwrite** — Create project, database (crm), collections (ghl_tokens, user_profiles, ai_conversations, etc.), storage buckets (documents, voice_files, property_photos).
3. **Deploy Apps Script** — Create Google Apps Script project, deploy each endpoint as a Web App, configure Script Properties with credentials.
4. **Configure Webhooks** — Set the Apps Script webhook-receiver URL as the Default Webhook URL in GHL Marketplace App settings.
5. **Build & Run Frontend** — Install dependencies, configure API endpoints, run mobile (React Native) or web (Next.js) app.

---

## Documentation

| Document | Description |
|----------|-------------|
| [TASKS.md](./TASKS.md) | Full task breakdown with dependencies for implementation |
| [FRONTEND.md](./FRONTEND.md) | Detailed frontend architecture, components, state management, data flows |
| [BACKEND.md](./BACKEND.md) | Detailed backend architecture, API endpoints, webhooks, cURL examples |
| `docs/backend-plan-v2.docx` | Complete backend architecture document (Word format) |
| `docs/frontend-breakdown.docx` | Complete frontend breakdown document (Word format) |
| `docs/design-spec.pdf` | Original UI/UX design specification |

---

## Design Principles

- **iOS-Native Feel** — Apple HIG compliant. SF Pro typography, SF Symbols icons, system colors, haptic feedback, dark mode.
- **Contacts ↔ Calendar Consistency** — Both pages share identical list layouts for zero learning curve.
- **Notes = Granola.ai Style** — Clean canvas, invisible AI that enhances after writing. Not a chatbot UI.
- **GHL as Source of Truth** — All CRM data lives in GHL. No data duplication across systems.
- **Security First** — GHL tokens never touch the frontend. All API calls proxied through server-side middleware.
- **Offline Capable** — Cached reads, queued writes, graceful degradation.

---

## License

Private / Proprietary. All rights reserved.
