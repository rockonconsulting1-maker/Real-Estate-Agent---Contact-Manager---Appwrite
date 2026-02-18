# ⚙️ BACKEND.md — Backend Architecture & API Reference

> Multi-tenant. Each user = own GHL sub-account. OAuth 2.0. Token vault in Appwrite.
> GHL Core DB · Apps Script Middleware · Appwrite Supplemental.

---

## 1. Architecture Overview

```
┌────────────────────────────────────────────────────────────────────┐
│                     FRONTEND (Mobile / Web)                        │
│            Sends Appwrite JWT on every request                     │
└───────────────────────────┬────────────────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────────────────┐
│                  APPS SCRIPT MIDDLEWARE                             │
│                                                                    │
│   doPost(e) → validate JWT → resolveUserContext(userId)            │
│            → fetch user's GHL token from Appwrite                  │
│            → ghlFetch(userCtx, endpoint, method, payload)          │
│            → return response to frontend                           │
│                                                                    │
│   15 deployed Web App endpoints + 1 webhook receiver               │
└──────────┬──────────────────────────────┬──────────────────────────┘
           │                              │
           ▼                              ▼
┌─────────────────────┐     ┌─────────────────────────────────┐
│    GHL CRM API      │     │         APPWRITE                │
│  (per-user sub-     │     │                                 │
│   account via       │     │  Auth (user sessions)           │
│   OAuth token)      │     │  ghl_tokens (encrypted vault)   │
│                     │     │  9 DB collections               │
│  Base URL:          │     │  3 storage buckets              │
│  services.lead      │     │  7 serverless functions         │
│  connectorhq.com   │     │  Realtime WebSocket             │
└─────────────────────┘     └─────────────────────────────────┘
```

### Key Principles

1. **GHL = Single Source of Truth** for all CRM data (contacts, deals, calendar, tasks, notes, conversations).
2. **Multi-tenant isolation** — each user's data in their own GHL sub-account. No shared locations.
3. **Frontend never holds GHL tokens** — all GHL API calls proxied through Apps Script.
4. **Event-driven sync** — GHL webhooks → Apps Script → Appwrite sync_events → Realtime push to clients.

---

## 2. Authentication

### 2.1 Two OAuth Paths

Both paths end at the same state: Appwrite session + GHL Location token in vault.

**Path A — Appwrite Auth first, then connect GHL:**

```
1. User signs up / logs in via Appwrite Auth (email, Google OAuth, magic link)
2. Appwrite issues session token → user authenticated
3. User taps "Connect Your GHL Account"
4. Redirect → https://marketplace.gohighlevel.com/oauth/chooselocation
     ?response_type=code
     &redirect_uri=https://your-domain.com/auth/ghl/callback
     &client_id=YOUR_CLIENT_ID
     &scope=contacts.readonly contacts.write calendars.readonly ...
5. User picks sub-account → authorizes → redirect back with code
6. Backend exchanges code for access_token + refresh_token
7. Tokens encrypted + stored in Appwrite ghl_tokens linked to userId
8. Done — user is fully connected
```

**Path B — GHL Marketplace install first:**

```
1. User clicks "Install" in GHL Marketplace
2. GHL redirects to redirect_uri with authorization code
3. Backend exchanges code, gets tokens + locationId + GHL userId
4. Backend auto-creates Appwrite account (or links if exists)
5. Tokens stored, session created
6. INSTALL webhook confirms installation
```

### 2.2 GHL Marketplace App Configuration

| Setting | Value |
|---------|-------|
| App Type | Sub-Account (Location) |
| Distribution | Private (invite-only) or Public |
| Redirect URI | `https://your-domain.com/auth/ghl/callback` |
| Default Webhook URL | Apps Script webhook-receiver deploy URL |
| Scopes | See Section 7 |

### 2.3 Token Lifecycle

| Event | Handler | Action |
|-------|---------|--------|
| Token issued | OAuth callback | Store access_token, refresh_token, expires_at, locationId in Appwrite ghl_tokens (encrypted) |
| API call | Apps Script | Check expires_at. If < 1hr, refresh inline before calling GHL |
| Token refresh | Apps Script | POST /oauth/token (grant_type=refresh_token). Update Appwrite. Invalidate cache |
| Refresh fails | Apps Script | Set status=refresh_failed. Push "Reconnect" notification |
| Proactive refresh | Cron (every 12hr) | Iterate all active tokens, refresh those expiring within 6hr |
| User uninstalls | UNINSTALL webhook | Delete tokens. Mark disconnected. Retain Appwrite data |

**Token Exchange cURL:**
```bash
curl -X POST "https://services.leadconnectorhq.com/oauth/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "client_id=CLIENT_ID&client_secret=CLIENT_SECRET&grant_type=authorization_code&code=AUTH_CODE&redirect_uri=REDIRECT_URI"
```

**Token Refresh cURL:**
```bash
curl -X POST "https://services.leadconnectorhq.com/oauth/token" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "client_id=CLIENT_ID&client_secret=CLIENT_SECRET&grant_type=refresh_token&refresh_token=REFRESH_TOKEN"
```

---

## 3. GHL Data Model (Per User Sub-Account)

### 3.1 Contact Object (Leads, Contacts, Clients)

Single GHL Contact object serves all people. Distinguished by `lifecycle_stage` custom field + tags.

| Stage | Tag | Custom Field | Description |
|-------|-----|-------------|-------------|
| Lead | `lead` | `Lead` | New inquiry, not qualified |
| Contact | `contact` | `Contact` | Qualified, communicating |
| Client | `client` | `Client` | Active transaction |
| Past Client | `past-client` | `Past Client` | Closed, in nurture |
| Referral | `referral` | `Referral` | Referred by existing contact |

### 3.2 Custom Fields on Contact (22 fields)

| Field | Type | Purpose |
|-------|------|---------|
| `lifecycle_stage` | Dropdown | Lead / Contact / Client / Past Client / Referral |
| `lead_source` | Dropdown | Zillow / Realtor.com / Referral / Open House / Social / Website / Cold Call / Other |
| `lead_type` | Dropdown | Buyer / Seller / Both / Investor / Renter |
| `lead_score` | Number | 0–100 for prioritization |
| `lead_temperature` | Dropdown | Hot / Warm / Cold |
| `preferred_contact_method` | Dropdown | Phone / Text / Email / WhatsApp |
| `budget_min` | Number | Min property budget |
| `budget_max` | Number | Max property budget |
| `preapproval_status` | Dropdown | Not Started / In Progress / Approved / Denied |
| `preapproval_amount` | Number | Approved mortgage amount |
| `lender_name` | Text | Lender contact name |
| `areas_of_interest` | Text | Neighborhoods/areas |
| `property_type_pref` | Dropdown | SFH / Condo / Townhome / Multi-Family / Land |
| `bedroom_min` | Number | Min bedrooms |
| `bathroom_min` | Number | Min bathrooms |
| `assigned_agent` | User Picker | Assigned realtor |
| `last_contact_date` | Date | Last interaction |
| `next_followup_date` | Date | Next scheduled touch |
| `referral_source_contact` | Text | Referrer contact ID |
| `closing_date` | Date | Expected/actual close |
| `commission_amount` | Number | Expected commission |
| `notes_summary` | Long Text | AI-generated summary |

### 3.3 Pipelines (Provisioned per user)

**Buyer Pipeline (10 stages):** New Inquiry → Consultation Scheduled → Pre-Approval → Property Search → Offer Submitted → Under Contract → Inspection/Appraisal → Closing → Closed Won → Closed Lost

**Seller Pipeline (10 stages):** New Lead → CMA/Listing Presentation → Listing Agreement → Pre-Market Prep → Active Listing → Offer Received → Under Contract → Closing → Closed Won → Closed Lost

### 3.4 Custom Objects (3 of 10 max per sub-account)

**Properties:** property_name, mls_number, property_type, listing_price, listing_status, bedrooms, bathrooms, sqft, lot_size, year_built, address_full, city, state, zip, neighborhood, showing_notes, property_url

**Showings:** showing_title, showing_date, showing_status (Scheduled/Completed/Cancelled/No-Show), feedback, rating

**Transactions:** transaction_name, transaction_type (Purchase/Sale/Lease/Referral), contract_price, earnest_money, inspection_date, appraisal_date, closing_date, title_company, transaction_status, commission_rate, commission_amount

### 3.5 Associations

- Contact ↔ Property (Many-to-Many)
- Contact ↔ Transaction (Many-to-Many)
- Contact ↔ Showing (One-to-Many)
- Showing ↔ Property (Many-to-One)
- Opportunity ↔ Property (One-to-One)
- Opportunity ↔ Transaction (One-to-One)

### 3.6 Calendars (6 per user)

Showings, Consultations, Closings, Follow-ups, Open Houses, Personal

### 3.7 Tags (~50 provisioned)

**Lifecycle:** lead, contact, client, past-client, referral
**Lead type:** buyer-lead, seller-lead, investor-lead, hot-lead, warm-lead, cold-lead
**Status:** active, nurture, inactive, closed-won, closed-lost, expired, motivated, prospect
**Vendor:** vendor, lender, preferred-lender, inspector, appraiser, contractor, attorney, insurance, staging, photographer
**Industry:** realtor, agent, cooperating, referral-agent, team-member, investor
**Priority:** a-priority, b-priority, c-priority, vip, high-value, high-touch
**Source:** open-house, website, zillow, facebook, referral, sign-call, door-knock, networking-event
**Other:** timeline-30, timeline-60, timeline-90, has-kids, has-pets, local-calgary, soi, friend, family

---

## 4. Appwrite Services

### 4.1 Auth

- Methods: Email/Password, Google OAuth, Magic Link
- Sessions: Multi-device, auto-refresh
- Roles via Teams: Admin (broker), Agent, Assistant

### 4.2 GHL Token Vault (`ghl_tokens` collection)

Most security-critical collection. Stores per-user encrypted GHL OAuth tokens.

| Attribute | Type | Required | Description |
|-----------|------|----------|-------------|
| `userId` | string | Yes | Appwrite Auth userId (owner) |
| `locationId` | string | Yes | GHL sub-account ID |
| `companyId` | string | No | GHL agency ID |
| `access_token` | string (2000) | Yes | Encrypted with AES-256 |
| `refresh_token` | string (2000) | Yes | Encrypted with AES-256 |
| `token_type` | string | Yes | Always "Bearer" |
| `expires_at` | datetime | Yes | When access_token expires |
| `scopes` | string (2000) | Yes | Granted scopes |
| `userType` | string | Yes | "Location" |
| `status` | string | Yes | active / expired / disconnected / refresh_failed |
| `last_refreshed` | datetime | No | Last successful refresh |
| `installed_at` | datetime | Yes | Installation timestamp |

**Security:** Server-side API key access only. Frontend never reads. AES-256 encryption with key in env var.

### 4.3 All Collections

| Collection | Purpose | Key Attributes |
|------------|---------|----------------|
| `ghl_tokens` | OAuth token vault | userId, locationId, access_token, refresh_token, expires_at, status |
| `user_profiles` | Extended user profile | userId, name, timezone, role, defaultView, notificationPrefs, onboardingComplete |
| `ai_conversations` | AI chat history | userId, messages[], model, createdAt, contactContext |
| `ai_summaries` | AI contact summaries | userId, contactId, summary, generatedAt |
| `document_metadata` | File metadata | userId, contactId, fileName, fileType, appwriteFileId, uploadedAt |
| `voice_recordings` | Voice note metadata | userId, contactId, duration, transcription, storageFileId |
| `notification_queue` | Push notification queue | userId, title, body, data, sent, sentAt |
| `sync_events` | Realtime sync from webhooks | userId, eventType, entityId, payload, timestamp |
| `provisioning_log` | Sub-account setup tracking | userId, locationId, step, status, error, timestamp |

All collections use document-level permissions scoped by userId.

### 4.4 Storage Buckets

| Bucket | Allowed Extensions | Max Size |
|--------|--------------------|----------|
| `documents` | pdf, doc, docx, jpg, jpeg, png | 10MB |
| `voice_files` | mp3, wav, m4a | 50MB |
| `property_photos` | jpg, jpeg, png | 10MB |

### 4.5 Functions

| Function | Trigger | Purpose |
|----------|---------|---------|
| `handleGhlOAuthCallback` | HTTP (redirect_uri) | Exchange code for tokens, store, create/link user |
| `refreshGhlTokens` | Schedule (every 12hr) | Proactive token refresh for all active users |
| `provisionSubAccount` | HTTP | Create custom fields, pipelines, objects, tags in user's GHL |
| `processVoiceAudio` | Storage event | Transcribe audio → Appwrite DB + GHL Note |
| `aiChatHandler` | HTTP | AI proxy with GHL context injection |
| `pushNotification` | Schedule (every 1min) | Process notification_queue → FCM/APNs |
| `dailyDigest` | Schedule (daily) | Generate summary email from GHL stats |

### 4.6 Realtime

Subscriptions: `sync_events` (live CRM updates), `notification_queue` (push alerts), `ai_conversations` (streaming AI responses).

Flow: GHL webhook → Apps Script processes → writes sync_events with userId → Appwrite Realtime → frontend receives.

---

## 5. Apps Script Middleware (Multi-Tenant)

### 5.1 Request Flow (Every API Call)

```
1. Frontend POST to Apps Script endpoint
   Headers: { Authorization: "Bearer APPWRITE_JWT", Content-Type: "application/json" }
   Body: { action: "list", ...params }

2. Apps Script doPost(e):
   a. Parse request
   b. Extract JWT from Authorization header
   c. Call resolveUserContext(jwt):
      - Validate JWT against Appwrite
      - Extract userId
      - Check CacheService (key: userId, TTL: 20min)
      - If miss: query Appwrite ghl_tokens by userId
      - If expires_at < 1hr: refresh token inline
      - Return { userId, locationId, accessToken }
   d. Route to action handler
   e. Handler calls ghlFetch(userCtx, endpoint, method, payload)
   f. ghlFetch injects user's token + locationId + Version header
   g. Returns response to frontend
```

### 5.2 Core Functions

| Function | Description |
|----------|-------------|
| `resolveUserContext(jwt)` | Validates JWT → userId → GHL token from Appwrite (cached). Returns { userId, locationId, accessToken }. |
| `ghlFetch(userCtx, endpoint, method, payload)` | Makes GHL API call with user's token. Auto-retry on 429. Logs to audit sheet. |
| `ghlFetchAll(userCtx, endpoint, params)` | Pagination helper. Fetches all pages. |
| `refreshToken(userId)` | Calls GHL /oauth/token with refresh_token. Updates Appwrite + invalidates cache. |
| `routeRequest(e)` | Top-level doPost. Parses request, validates, routes to action handler. |

### 5.3 Deployed Endpoints

All require Appwrite JWT. All accept POST. Action determined by `action` field in body.

| Endpoint | Purpose | GHL APIs Used |
|----------|---------|---------------|
| `api-leads` | Lead CRUD + qualify + tasks/notes/convos/appts | Contacts, Custom Fields, Tags |
| `api-contacts` | Contact CRUD + convert + linkProperty | Contacts, Custom Fields, Tags, Associations |
| `api-clients` | Client CRUD + deals + transactions | Contacts, Opportunities, Custom Objects |
| `api-calendar` | Calendar events + appointments + slots | Calendars, Events, Appointments |
| `api-tasks` | Task CRUD + location search + batch | Contact Tasks, Location Tasks |
| `api-notes` | Note CRUD + voice note creation | Contact Notes |
| `api-conversations` | Fetch threads + send messages | Conversations, Messages |
| `api-pipeline` | Pipeline/opportunity management | Opportunities, Pipelines |
| `api-properties` | Property custom object CRUD | Custom Objects, Records, Associations |
| `api-documents` | Document generation + templates | Proposals, Media |
| `api-dashboard` | Aggregated stats | Multiple (Contacts, Opps, Tasks) |
| `api-search` | Global cross-object search | Contacts, Opportunities, Custom Objects |
| `api-ai` | AI assistant proxy | Contacts (context), Notes (save) |
| `api-auth` | OAuth callback (alternate to Appwrite Fn) | OAuth token exchange |
| `webhook-receiver` | GHL webhook demuxer for ALL users | N/A (receives from GHL) |

### 5.4 Endpoint Action Reference

#### api-leads

| Action | GHL Call | Description |
|--------|----------|-------------|
| `list` | GET /contacts/?tag=lead&limit=100 | Paginated list with search + scope filter |
| `get` | GET /contacts/{id} | Full contact with custom fields |
| `create` | POST /contacts/ | With tag:lead + lifecycle_stage=Lead |
| `update` | PUT /contacts/{id} | Partial update (changed fields only) |
| `qualify` | PUT tags + PUT custom fields + POST /opportunities | Lead → Contact conversion |
| `tasks` | GET /contacts/{id}/tasks | Contact's tasks |
| `notes` | GET /contacts/{id}/notes | Contact's notes |
| `convos` | GET /conversations/search?contactId=X | Contact's conversation threads |
| `appts` | GET /contacts/{id}/appointments | Contact's appointments |

#### api-calendar

| Action | GHL Call | Description |
|--------|----------|-------------|
| `calendars` | GET /calendars/ | List all calendars |
| `events` | GET /calendars/events?startDate=X&endDate=Y | Events in date range |
| `slots` | GET /calendars/{id}/free-slots | Available booking slots |
| `create` | POST /calendars/events/appointments | Create appointment |
| `update` | PUT /calendars/events/appointments/{id} | Modify event |
| `delete` | DELETE /calendars/events/{id} | Cancel event |
| `block` | POST /calendars/events/block-slots | Block time slot |

#### api-tasks

| Action | GHL Call | Description |
|--------|----------|-------------|
| `list` | POST /locations/{id}/tasks/search | Location-wide task search |
| `byContact` | GET /contacts/{id}/tasks | Tasks for specific contact |
| `create` | POST /contacts/{id}/tasks | Create task |
| `update` | PUT /contacts/{id}/tasks/{taskId} | Modify task |
| `delete` | DELETE /contacts/{id}/tasks/{taskId} | Delete task |
| `complete` | PUT with completed:true | Mark task complete |
| `batchCreate` | Multiple POSTs | Apply task template |

### 5.5 Cron Jobs (Time-Driven Triggers)

| Schedule | Job | Description |
|----------|-----|-------------|
| Every 12hr | Token refresh | Refresh tokens expiring within 6hr |
| Daily | Sync last_contact_date | Update contact touch dates |
| Daily | Flag stale leads | Mark leads with no activity > 14 days |
| Daily | Update lead scores | Recalculate based on activity |
| Hourly | Overdue task check | Push reminders for overdue tasks |
| Weekly | Pipeline report | Per-user deal summary |
| Weekly | Commission forecast | Per-user commission projections |

Cron jobs iterate active users in ghl_tokens, resolve each user's token, make per-user API calls. GHL rate limits are per-location.

---

## 6. Webhooks

### 6.1 Architecture

GHL sends ALL user webhooks to a single endpoint (Default Webhook URL). The receiver must demultiplex by locationId.

```
GHL Event → POST to webhook-receiver (Apps Script)
  → Parse locationId from payload
  → Cache lookup: locationId → userId (30min cache, fallback: Appwrite query)
  → Route to event handler
  → Write sync_events + notification_queue with userId
  → Return 200 OK immediately
```

### 6.2 Subscribed Events

| Event | Scope | Handler Action |
|-------|-------|----------------|
| `INSTALL` | — | Store tokens, trigger provisioning |
| `UNINSTALL` | — | Delete tokens, mark disconnected |
| `ContactCreate` | contacts.readonly | Auto-tag lead, push notification |
| `ContactDelete` | contacts.readonly | Clean up Appwrite data |
| `ContactTagUpdate` | contacts.readonly | Detect lifecycle changes |
| `NoteCreate` | contacts.readonly | Trigger AI summary regen, push |
| `TaskCreate` | contacts.readonly | Push notification |
| `InboundMessage` | conversations/message.readonly | Push notification, Realtime update |
| `OutboundMessage` | conversations/message.readonly | Realtime update |
| `AppointmentCreate` | calendars.readonly | Push notification, Realtime |
| `OpportunityCreate` | opportunities.readonly | Push notification, pipeline update |
| `OpportunityStageUpdate` | opportunities.readonly | Trigger stage task checklist |
| `OpportunityStatusUpdate` | opportunities.readonly | Won/lost automation |
| `OpportunityMonetaryValueUpdate` | opportunities.readonly | Commission recalc |

---

## 7. Required OAuth Scopes (30)

```
contacts.readonly
contacts.write
calendars.readonly
calendars.write
calendars/events.readonly
calendars/events.write
opportunities.readonly
opportunities.write
conversations.readonly
conversations.write
conversations/message.readonly
conversations/message.write
locations.readonly
locations/customFields.readonly
locations/customFields.write
locations/tags.readonly
locations/tags.write
locations/tasks.readonly
objects.readonly
objects.write
objects/records.readonly
objects/records.write
associations.readonly
associations.write
associations/relation.readonly
associations/relation.write
medias.readonly
medias.write
workflows.readonly
users.readonly
```

---

## 8. Sub-Account Provisioning

On first install, each user's GHL sub-account must be set up with the app's required resources. Runs once per user, idempotent (safe to retry).

### 8.1 Provisioning Steps (~90–100 API calls)

| Step | GHL Endpoint | Count |
|------|-------------|-------|
| Create Custom Fields | POST /locations/{id}/customFields | 22 |
| Create Tags | POST /locations/{id}/tags/ | ~50 |
| Create Buyer Pipeline | POST /opportunities (pipeline + stages) | 1 |
| Create Seller Pipeline | POST /opportunities (pipeline + stages) | 1 |
| Create Properties Custom Object | POST /objects | 1 + fields |
| Create Showings Custom Object | POST /objects | 1 + fields |
| Create Transactions Custom Object | POST /objects | 1 + fields |
| Create Associations | POST /associations/ | 5–7 |
| Create Calendars | POST /calendars/ | 6 |

At 100 req/10sec GHL rate limit, provisioning completes in ~15 seconds.

### 8.2 Idempotency

Each step: GET to check if resource exists → skip if present → POST to create if missing. Logged in `provisioning_log`. Retried 3x on failure. `user_profiles.onboardingComplete = true` on success.

---

## 9. cURL Reference

### Frontend → Apps Script (Create Lead)

```bash
curl -X POST "https://script.google.com/macros/s/DEPLOY_ID/exec" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer APPWRITE_JWT" \
  -d '{
    "action": "create",
    "firstName": "Jane",
    "lastName": "Doe",
    "email": "jane@email.com",
    "phone": "+15551234567",
    "leadType": "Buyer",
    "leadSource": "Zillow",
    "leadTemperature": "Hot",
    "tags": ["lead", "buyer-lead", "hot-lead"]
  }'
```

### Apps Script → GHL (Internal, after resolving user token)

```bash
curl -X POST "https://services.leadconnectorhq.com/contacts/" \
  -H "Authorization: Bearer USER_ACCESS_TOKEN" \
  -H "Version: 2021-07-28" \
  -H "Content-Type: application/json" \
  -d '{
    "locationId": "USER_LOCATION_ID",
    "firstName": "Jane",
    "lastName": "Doe",
    "email": "jane@email.com",
    "phone": "+15551234567",
    "tags": ["lead", "buyer-lead", "hot-lead"],
    "customFields": [
      {"key": "lifecycle_stage", "value": "Lead"},
      {"key": "lead_type", "value": "Buyer"},
      {"key": "lead_source", "value": "Zillow"},
      {"key": "lead_temperature", "value": "Hot"}
    ]
  }'
```

### Create Appointment

```bash
curl -X POST "https://services.leadconnectorhq.com/calendars/CALENDAR_ID/events" \
  -H "Authorization: Bearer USER_ACCESS_TOKEN" \
  -H "Version: 2021-07-28" \
  -H "Content-Type: application/json" \
  -d '{
    "locationId": "USER_LOCATION_ID",
    "contactId": "CONTACT_ID",
    "startTime": "2026-02-20T14:00:00.000Z",
    "endTime": "2026-02-20T15:00:00.000Z",
    "title": "Property Showing - 123 Main St"
  }'
```

### Create Task

```bash
curl -X POST "https://services.leadconnectorhq.com/contacts/CONTACT_ID/tasks" \
  -H "Authorization: Bearer USER_ACCESS_TOKEN" \
  -H "Version: 2021-07-28" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Follow up with lead",
    "description": "Call to discuss property preferences",
    "dueDate": "2026-02-20T17:00:00.000Z"
  }'
```

### Create Opportunity

```bash
curl -X POST "https://services.leadconnectorhq.com/opportunities/" \
  -H "Authorization: Bearer USER_ACCESS_TOKEN" \
  -H "Version: 2021-07-28" \
  -H "Content-Type: application/json" \
  -d '{
    "locationId": "USER_LOCATION_ID",
    "contactId": "CONTACT_ID",
    "name": "Smith - Downtown Condo Purchase",
    "pipelineId": "BUYER_PIPELINE_ID",
    "stageId": "FIRST_STAGE_ID",
    "status": "open",
    "monetaryValue": 450000
  }'
```

### Upload to Appwrite Storage

```bash
curl -X POST "https://cloud.appwrite.io/v1/storage/buckets/documents/files" \
  -H "X-Appwrite-Project: PROJECT_ID" \
  -H "X-Appwrite-Key: API_KEY" \
  -F "fileId=unique()" \
  -F "file=@document.pdf"
```

### Store Token in Appwrite (Server-Side)

```bash
curl -X POST "https://cloud.appwrite.io/v1/databases/crm/collections/ghl_tokens/documents" \
  -H "X-Appwrite-Project: PROJECT_ID" \
  -H "X-Appwrite-Key: SERVER_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "documentId": "unique()",
    "data": {
      "userId": "APPWRITE_USER_ID",
      "locationId": "GHL_LOCATION_ID",
      "access_token": "ENCRYPTED_TOKEN",
      "refresh_token": "ENCRYPTED_REFRESH",
      "token_type": "Bearer",
      "expires_at": "2026-02-18T12:00:00Z",
      "scopes": "contacts.readonly contacts.write ...",
      "userType": "Location",
      "status": "active",
      "installed_at": "2026-02-17T12:00:00Z"
    }
  }'
```

---

## 10. Rate Limits & Error Handling

### GHL Rate Limits

- **Burst:** 100 requests per 10 seconds (per location)
- **Daily:** 200,000 requests per day (per location)

Since each user has their own location, rate limits are per-user (not shared).

### Retry Strategy

```javascript
async function ghlFetchWithRetry(url, options, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    const response = await fetch(url, options);
    if (response.status === 429) {
      const delay = Math.pow(2, i) * 1000 + Math.random() * 1000;
      await sleep(delay);
      continue;
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  }
  throw new Error('Max retries exceeded');
}
```

### GHL Error Codes

| Code | Meaning | Response |
|------|---------|----------|
| 400 | Bad Request | Invalid params — return validation error to frontend |
| 401 | Unauthorized | Token expired/invalid — trigger refresh, retry once |
| 403 | Forbidden | Missing scope — log error, return scope error |
| 404 | Not Found | Resource doesn't exist — return 404 to frontend |
| 429 | Rate Limited | Exponential backoff retry (3x max) |
| 500 | GHL Server Error | Retry once after 2s, then return error |

---

## 11. Environment Variables

```bash
# GHL Marketplace App
GHL_CLIENT_ID=your_client_id
GHL_CLIENT_SECRET=your_client_secret
GHL_REDIRECT_URI=https://your-domain.com/auth/ghl/callback

# Appwrite
APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
APPWRITE_PROJECT_ID=your_project_id
APPWRITE_API_KEY=your_server_api_key
APPWRITE_DATABASE_ID=crm

# Token Encryption
TOKEN_ENCRYPTION_KEY=your_aes_256_key

# AI
OPENAI_API_KEY=your_key
# or ANTHROPIC_API_KEY=your_key

# Google Cloud
GOOGLE_SPEECH_API_KEY=your_key
GOOGLE_TTS_API_KEY=your_key

# Webhook
WEBHOOK_SECRET=your_signing_secret
```

For Apps Script: store all above in Script Properties (PropertiesService.getScriptProperties()).

---

## 12. Page → API → GHL Mapping

| Page | Apps Script Endpoint | Primary GHL APIs | Writes To |
|------|---------------------|------------------|-----------|
| Leads | api-leads | Contacts, Custom Fields, Tags | GHL Contacts, Tasks, Notes |
| Contacts | api-contacts | Contacts, Associations | GHL Contacts |
| Clients | api-clients | Contacts, Opportunities, Custom Objects | GHL Contacts, Opps |
| Calendar | api-calendar | Calendars, Events | GHL Appointments |
| Tasks | api-tasks | Contact Tasks, Location Tasks | GHL Tasks |
| Notes | api-notes | Contact Notes | GHL Notes, Appwrite Storage |
| AI Assistant | api-ai | Contacts (context), Notes | Appwrite ai_conversations, GHL Notes |
| Documents | api-documents | Proposals, Media | GHL Docs, Appwrite Storage |
| Conversations | api-conversations | Conversations, Messages | GHL Messages |
| Dashboard | api-dashboard | Contacts, Opps, Tasks | Read-only |
| Search | api-search | Contacts, Opps, Custom Objects | Read-only |

---

## 13. Supplementary Backend Infrastructure (AI Agent Managed)

AI agents have MCP setup for additional backend services to enhance scalability and performance.

### Render.dev
- Used for hosting specialized backend microservices that exceed Apps Script's 6-minute timeout or memory limits.
- Agents can manage services, monitor logs, and check performance metrics via the `render_*` MCP tools.

### Supabase
- Used for advanced relational data requirements, real-time subscriptions, and complex Row Level Security (RLS).
- Agents can manage databases, run SQL migrations, and deploy Edge Functions via the `supabase_*` MCP tools.

### Neon
- Used for serverless Postgres with advanced branching and SQL tuning capabilities.
- Agents can optimize query performance and manage database branches for safe development via the `neon_*` MCP tools.
