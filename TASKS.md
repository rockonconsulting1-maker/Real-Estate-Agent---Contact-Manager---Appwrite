# 📋 TASKS.md — Implementation Task Breakdown

> All tasks organized by phase and dependency. Check boxes track completion.
> Tasks with `[DEP: ...]` cannot start until the listed dependencies are done.

---

## Phase 0: Project Management & Tooling

### 0.1 Linear Setup
- [ ] Create Linear workspace and team
- [ ] Import tasks from TASKS.md into Linear issues
- [ ] Configure cycles and milestones
- [ ] AI Agents to use `linear_*` tools for tracking and updates

### 0.2 MCP Integration
- [ ] AI Agents to verify access to all MCP toolsets (Linear, Render, Supabase, Neon, Stitch)
- [ ] Document service IDs and workspace settings in relevant .md files

---

## Phase 1: Auth & Token Infrastructure

### 1.1 GHL Marketplace App Setup
- [ ] Register app in GHL Marketplace Developer portal
- [ ] Configure app name, type (Sub-Account), distribution (Private)
- [ ] Set redirect URI to `https://your-domain.com/auth/ghl/callback`
- [ ] Request all required OAuth scopes (contacts, calendars, opportunities, conversations, objects, associations, media, locations, workflows, users)
- [ ] Set Default Webhook URL to Apps Script webhook-receiver endpoint
- [ ] Record client_id and client_secret securely

### 1.2 Appwrite Project Setup
- [ ] Create Appwrite project (Cloud or self-hosted)
- [ ] Configure Auth: enable Email/Password, Google OAuth, Magic Link
- [ ] Create database `crm`
- [ ] Create collection: `ghl_tokens` (schema: userId, locationId, companyId, access_token, refresh_token, token_type, expires_at, scopes, userType, status, last_refreshed, installed_at)
- [ ] Create collection: `user_profiles` (schema: userId, name, timezone, role, defaultView, notificationPrefs, onboardingComplete)
- [ ] Create collection: `ai_conversations` (schema: userId, messages, model, createdAt, contactContext)
- [ ] Create collection: `ai_summaries` (schema: userId, contactId, summary, generatedAt)
- [ ] Create collection: `document_metadata` (schema: userId, contactId, fileName, fileType, appwriteFileId, uploadedAt)
- [ ] Create collection: `voice_recordings` (schema: userId, contactId, duration, transcription, storageFileId)
- [ ] Create collection: `notification_queue` (schema: userId, title, body, data, sent, sentAt)
- [ ] Create collection: `sync_events` (schema: userId, eventType, entityId, payload, timestamp)
- [ ] Create collection: `provisioning_log` (schema: userId, locationId, step, status, error, timestamp)
- [ ] Set document-level permissions on all collections (userId-scoped read/write)
- [ ] Create storage bucket: `documents` (PDF, DOCX, JPG, PNG; 10MB max)
- [ ] Create storage bucket: `voice_files` (MP3, WAV, M4A; 50MB max)
- [ ] Create storage bucket: `property_photos` (JPG, PNG; 10MB max)
- [ ] Configure bucket permissions (user-scoped)

### 1.3 OAuth Callback Handler
- [ ] Build Appwrite Function: `handleGhlOAuthCallback` [DEP: 1.1, 1.2]
  - [ ] Accept authorization code from GHL redirect
  - [ ] Exchange code for access_token + refresh_token via POST /oauth/token
  - [ ] Encrypt tokens with AES-256 (key from env var)
  - [ ] Store in `ghl_tokens` collection linked to Appwrite userId
  - [ ] Handle Path A: user already has Appwrite session → link GHL tokens
  - [ ] Handle Path B: user coming from GHL install → auto-create Appwrite account + session
  - [ ] Redirect user back to app with success/error status
- [ ] Write unit tests for token exchange and storage
- [ ] Write unit tests for both auth paths

### 1.4 Token Refresh System
- [ ] Build Appwrite Function: `refreshGhlTokens` (scheduled every 12 hours) [DEP: 1.2]
  - [ ] Query all `ghl_tokens` where status='active' and expires_at < 6 hours from now
  - [ ] For each: call GHL /oauth/token with grant_type=refresh_token
  - [ ] Update access_token, refresh_token, expires_at in Appwrite
  - [ ] On failure: set status='refresh_failed', log error
  - [ ] On repeated failure (3x): set status='disconnected', push notification to user
- [ ] Write unit tests for refresh logic and failure handling

### 1.5 Apps Script Core Auth Module
- [ ] Create Apps Script project
- [ ] Build `Auth.gs`: resolveUserContext(jwt) function [DEP: 1.2]
  - [ ] Validate Appwrite JWT (call Appwrite /account or verify signature)
  - [ ] Extract userId from validated session
  - [ ] Check CacheService for cached token (key: userId, TTL: 20min)
  - [ ] If cache miss: query Appwrite `ghl_tokens` by userId
  - [ ] Check expires_at — if < 1 hour, trigger inline refresh
  - [ ] Return { userId, locationId, accessToken } context object
  - [ ] Handle error states: no token found, token disconnected, refresh failed
- [ ] Build `Cache.gs`: CacheService wrapper with invalidation helpers
- [ ] Store GHL_CLIENT_ID, GHL_CLIENT_SECRET, APPWRITE credentials in Script Properties
- [ ] Write test harness for resolveUserContext with mock JWTs

### 1.6 Apps Script GHL Wrapper
- [ ] Build `GHL.gs`: ghlFetch(userCtx, endpoint, method, payload) [DEP: 1.5]
  - [ ] Inject user's access_token as Authorization header
  - [ ] Inject Version: 2021-07-28 header
  - [ ] Inject locationId into query/body where required
  - [ ] Implement retry with exponential backoff on 429 rate limits
  - [ ] Parse response, normalize errors
  - [ ] Log request/response to Sheets-based audit log
- [ ] Build pagination helper: ghlFetchAll(userCtx, endpoint, params)
- [ ] Write test calls against a test GHL sub-account

### 1.7 Frontend Auth Flows
- [ ] Build sign-up screen (email/password, Google OAuth, magic link) via Appwrite SDK [DEP: 1.2]
- [ ] Build login screen
- [ ] Build "Connect Your GHL Account" screen with OAuth redirect button [DEP: 1.1]
- [ ] Handle OAuth callback deep link / redirect in app
- [ ] Build session persistence (Appwrite JWT stored in Keychain/SecureStore)
- [ ] Build auth state in Zustand store (isAuthenticated, isGhlConnected, user)
- [ ] Build "Reconnect GHL" prompt for disconnected state
- [ ] Test end-to-end: sign up → connect GHL → token stored → first API call succeeds

---

## Phase 2: Provisioning & Core CRM

### 2.1 Sub-Account Provisioning
- [ ] Build `provisioning.gs` in Apps Script (or Appwrite Function: `provisionSubAccount`) [DEP: 1.5, 1.6]
  - [ ] Create all 22 custom fields on Contact object via POST /locations/{locationId}/customFields
  - [ ] Create core tags (~50) via POST /locations/{locationId}/tags/
  - [ ] Create Buyer Pipeline with 10 stages
  - [ ] Create Seller Pipeline with 10 stages
  - [ ] Create Properties custom object with fields
  - [ ] Create Showings custom object with fields
  - [ ] Create Transactions custom object with fields
  - [ ] Create associations: Contact↔Property, Contact↔Transaction, Opportunity↔Property, Contact↔Showing, Showing↔Property
  - [ ] Create calendars: Showings, Consultations, Closings, Follow-ups, Open Houses, Personal
  - [ ] Log each step to `provisioning_log` collection
  - [ ] Make all steps idempotent (check existence before creation)
  - [ ] Implement retry (3x per step) on failure
- [ ] Build frontend provisioning progress screen (progress bar + step labels)
- [ ] Set `user_profiles.onboardingComplete = true` on success
- [ ] Test provisioning against a fresh GHL sub-account

### 2.2 Leads CRUD
- [ ] Build `api-leads.gs` endpoint [DEP: 1.5, 1.6, 2.1]
  - [ ] action=list: GET /contacts/ filtered by tag:lead, with pagination, search, scope filtering
  - [ ] action=get: GET /contacts/{contactId} with full custom fields
  - [ ] action=create: POST /contacts/ with lead tags + custom fields (lifecycle_stage=Lead)
  - [ ] action=update: PUT /contacts/{contactId} with changed fields
  - [ ] action=qualify: Update tags (remove lead, add contact), update lifecycle_stage, optionally create opportunity
  - [ ] action=tasks: GET /contacts/{contactId}/tasks
  - [ ] action=notes: GET /contacts/{contactId}/notes
  - [ ] action=convos: GET /conversations/search?contactId=X
  - [ ] action=appts: GET /contacts/{contactId}/appointments
- [ ] Deploy as Web App
- [ ] Test all actions with cURL

### 2.3 Contacts CRUD
- [ ] Build `api-contacts.gs` endpoint [DEP: 1.5, 1.6, 2.1]
  - [ ] Same CRUD pattern as leads, filtered by lifecycle_stage=Contact
  - [ ] action=convert: Convert contact to client (update tags + field, create opportunity)
  - [ ] action=linkProperty: POST /associations/relations
  - [ ] action=properties: GET /associations/relations/{recordId}
- [ ] Deploy and test

### 2.4 Clients CRUD
- [ ] Build `api-clients.gs` endpoint [DEP: 1.5, 1.6, 2.1]
  - [ ] Same CRUD pattern, filtered by lifecycle_stage=Client
  - [ ] action=deals: GET /opportunities/search?contactId=X&status=open
  - [ ] action=transaction: GET /objects/transactions/records/{id}
  - [ ] action=moveStage: PUT /opportunities/{id}
  - [ ] action=docs: GET /proposals/document?contactId=X
- [ ] Deploy and test

### 2.5 Calendar
- [ ] Build `api-calendar.gs` endpoint [DEP: 1.5, 1.6, 2.1]
  - [ ] action=calendars: GET /calendars/
  - [ ] action=events: GET /calendars/events?startDate=X&endDate=Y
  - [ ] action=slots: GET /calendars/{id}/free-slots
  - [ ] action=create: POST /calendars/events/appointments
  - [ ] action=update: PUT /calendars/events/appointments/{id}
  - [ ] action=delete: DELETE /calendars/events/{id}
  - [ ] action=block: POST /calendars/events/block-slots
- [ ] Deploy and test

### 2.6 Tasks
- [ ] Build `api-tasks.gs` endpoint [DEP: 1.5, 1.6, 2.1]
  - [ ] action=list: POST /locations/{id}/tasks/search
  - [ ] action=byContact: GET /contacts/{contactId}/tasks
  - [ ] action=create: POST /contacts/{contactId}/tasks
  - [ ] action=update: PUT /contacts/{contactId}/tasks/{taskId}
  - [ ] action=delete: DELETE /contacts/{contactId}/tasks/{taskId}
  - [ ] action=complete: PUT with completed:true
  - [ ] action=batchCreate: Multiple POST calls for task template application
- [ ] Deploy and test

### 2.7 Notes
- [ ] Build `api-notes.gs` endpoint [DEP: 1.5, 1.6, 2.1]
  - [ ] action=list: GET /contacts/{contactId}/notes
  - [ ] action=create: POST /contacts/{contactId}/notes
  - [ ] action=voiceCreate: Accept transcript text, save as GHL note, store audio metadata in Appwrite
  - [ ] action=update: PUT /contacts/{contactId}/notes/{id}
  - [ ] action=delete: DELETE /contacts/{contactId}/notes/{id}
- [ ] Deploy and test

### 2.8 Conversations
- [ ] Build `api-conversations.gs` endpoint [DEP: 1.5, 1.6]
  - [ ] action=list: GET /conversations/search?contactId=X
  - [ ] action=messages: GET conversation messages
  - [ ] action=send: POST /conversations/messages (SMS, Email)
- [ ] Deploy and test

### 2.9 Pipeline & Opportunities
- [ ] Build `api-pipeline.gs` endpoint [DEP: 1.5, 1.6, 2.1]
  - [ ] action=pipelines: GET /opportunities/pipelines
  - [ ] action=list: GET /opportunities/search
  - [ ] action=get: GET /opportunities/{id}
  - [ ] action=create: POST /opportunities
  - [ ] action=update: PUT /opportunities/{id}
  - [ ] action=moveStage: PUT /opportunities/{id} with new stageId
  - [ ] action=updateStatus: PUT /opportunities/{id}/status
- [ ] Deploy and test

### 2.10 Properties (Custom Objects)
- [ ] Build `api-properties.gs` endpoint [DEP: 1.5, 1.6, 2.1]
  - [ ] action=list: Query custom object records
  - [ ] action=get: GET /objects/properties/records/{id}
  - [ ] action=create: POST /objects/properties/records
  - [ ] action=update: PUT /objects/properties/records/{id}
  - [ ] action=delete: DELETE /objects/properties/records/{id}
  - [ ] action=byContact: GET associations/relations for contact
- [ ] Deploy and test

---

## Phase 3: Webhooks & Realtime

### 3.1 Webhook Receiver
- [ ] Build `webhook-receiver.gs` [DEP: 1.5, 2.2-2.10]
  - [ ] Parse incoming GHL webhook POST payload
  - [ ] Extract locationId from payload
  - [ ] Resolve locationId → userId via CacheService (fallback: Appwrite query)
  - [ ] Handle INSTALL event: store tokens, trigger provisioning
  - [ ] Handle UNINSTALL event: delete tokens, mark disconnected
  - [ ] Route all other events to type-specific handlers
  - [ ] Write to Appwrite `sync_events` collection with userId
  - [ ] Write to `notification_queue` where push notifications needed
  - [ ] Return 200 OK immediately on all webhooks
- [ ] Build locationId → userId cache (refreshed every 30 min)
- [ ] Deploy as Web App, set as Default Webhook URL in GHL Marketplace App

### 3.2 Webhook Event Handlers
- [ ] ContactCreate handler: auto-tag new leads, notify user [DEP: 3.1]
- [ ] ContactDelete handler: clean up Appwrite linked data [DEP: 3.1]
- [ ] ContactTagUpdate handler: detect lifecycle changes [DEP: 3.1]
- [ ] NoteCreate handler: trigger AI summary regeneration [DEP: 3.1]
- [ ] TaskCreate handler: push notification [DEP: 3.1]
- [ ] InboundMessage handler: push notification, update Realtime [DEP: 3.1]
- [ ] OutboundMessage handler: update Realtime [DEP: 3.1]
- [ ] AppointmentCreate handler: push notification [DEP: 3.1]
- [ ] OpportunityCreate handler: push notification [DEP: 3.1]
- [ ] OpportunityStageUpdate handler: trigger task checklists [DEP: 3.1]
- [ ] OpportunityStatusUpdate handler: won/lost automations [DEP: 3.1]
- [ ] OpportunityMonetaryValueUpdate handler: commission recalc [DEP: 3.1]

### 3.3 Appwrite Realtime Integration
- [ ] Configure Appwrite Realtime subscriptions in frontend [DEP: 1.2, 3.1]
  - [ ] Subscribe to `sync_events` collection (filtered by userId)
  - [ ] Subscribe to `notification_queue` collection
  - [ ] Subscribe to `ai_conversations` collection (for streaming AI)
- [ ] Build Realtime event dispatcher in Zustand store
- [ ] On sync_event: merge incoming data into relevant store slice
- [ ] On notification: show in-app toast + update badge counts
- [ ] Test: create contact in GHL → webhook fires → sync_event written → frontend updates live

### 3.4 Push Notifications
- [ ] Build Appwrite Function: `pushNotification` (scheduled every 1 min) [DEP: 1.2]
  - [ ] Query `notification_queue` where sent=false
  - [ ] Send via FCM (Android) / APNs (iOS)
  - [ ] Mark as sent, record sentAt
- [ ] Configure FCM / APNs credentials in Appwrite
- [ ] Register device tokens in frontend on login
- [ ] Test push notifications end-to-end

---

## Phase 4: Frontend — Core Pages

### 4.1 Shared Component Library
- [ ] TabBar component (6 tabs, SF Symbols, badge support) [DEP: 1.7]
- [ ] NavigationBar component (large title)
- [ ] SearchBar component (with scope buttons)
- [ ] ContactRow component (avatar, name, subtitle, badges, swipe actions)
- [ ] FAB (Floating Action Button) component
- [ ] PillBadge component (color variants)
- [ ] BottomSheetModal component (with detents)
- [ ] SectionHeader component
- [ ] ActionButtonRow component (Call, Text, Email, Directions)
- [ ] TimelineItem component (activity feed entries)
- [ ] EmptyState component
- [ ] SwipeAction component
- [ ] Toast component (success/error)
- [ ] SkeletonLoader component (list loading states)
- [ ] OfflineBanner component

### 4.2 Leads Page
- [ ] Main Leads List View [DEP: 4.1, 2.2]
  - [ ] Search bar with scope filters (All/Hot/Warm/Cold/By Source)
  - [ ] Segmented control (By Status / By Source)
  - [ ] Sectioned list with ContactRow components
  - [ ] FAB for Add Lead
  - [ ] Pull-to-refresh
  - [ ] Infinite scroll pagination
  - [ ] Empty state
- [ ] Add / Edit Lead Modal [DEP: 4.1, 2.2]
  - [ ] Form sections: Personal Info, Lead Details, Property Prefs, Quick Note
  - [ ] Validation with inline errors
  - [ ] Quick Add Task / Schedule Viewing bottom buttons
- [ ] Lead Detail View [DEP: 4.1, 2.2]
  - [ ] Hero card with avatar + action buttons
  - [ ] Internal tabs: Profile | Activity | Pipeline
  - [ ] Profile tab: all editable fields
  - [ ] Activity tab: chronological timeline
  - [ ] Pipeline tab: horizontal progress stepper
  - [ ] Embedded mini-views: tasks, events, properties
  - [ ] Bottom toolbar: Add Note, Create Task, Log Call
- [ ] Convert to Client Confirmation Modal [DEP: 4.2]
- [ ] AI Prioritize Modal [DEP: 4.2, 5.2]
- [ ] Filtered Leads Sub-Page with bulk actions [DEP: 4.2]

### 4.3 Contacts Page
- [ ] Main Contacts List View [DEP: 4.1, 2.3]
  - [ ] Search bar with scopes (All/SOI/Vendors/Top Referrers)
  - [ ] Sectioned list by contact type
  - [ ] Alphabetical index (right edge)
- [ ] Add / Edit Contact Modal [DEP: 4.1, 2.3]
- [ ] Bulk Import Modal (iOS Contacts, CSV, Business Card scan) [DEP: 4.3]
- [ ] Contact Detail View [DEP: 4.1, 2.3]
  - [ ] Hero card + action buttons
  - [ ] Info, Interaction History, Related Leads/Clients sections
- [ ] Vendor Group Sub-Page [DEP: 4.3]

### 4.4 Clients Page
- [ ] Main Clients List View (List + Pipeline toggle) [DEP: 4.1, 2.4]
  - [ ] List mode: ContactRow with transaction stage pills
  - [ ] Pipeline mode: Kanban board with drag-and-drop cards
- [ ] KanbanBoard, KanbanColumn, KanbanCard components [DEP: 4.1]
- [ ] Add / Edit Client Modal (full-screen) [DEP: 4.1, 2.4]
- [ ] Client Detail View [DEP: 4.1, 2.4]
  - [ ] Tabs: Profile | Transactions | Documents | Activity
- [ ] Request Review Modal [DEP: 4.4]

### 4.5 Calendar Page
- [ ] Main Calendar View [DEP: 4.1, 2.5]
  - [ ] Segmented control: List | Day | Week | Month
  - [ ] List mode: sectioned by date (identical to Contacts layout)
  - [ ] Day view: 24-hour vertical timeline
  - [ ] Week view: 7-column grid
  - [ ] Month view: iOS-style grid with dots
- [ ] MonthGrid, DayTimeline, WeekGrid, EventBlock components [DEP: 4.1]
- [ ] Event Detail View [DEP: 4.1, 2.5]
- [ ] New / Edit Event Modal [DEP: 4.1, 2.5]
  - [ ] Attendee search across all entities
  - [ ] Conflict detection

### 4.6 Tasks Page
- [ ] Main Tasks List View [DEP: 4.1, 2.6]
  - [ ] Scopes: Today | Upcoming | Overdue | Completed
  - [ ] Sections: Overdue (red), Today, This Week, Later
  - [ ] Checkbox animations, swipe to complete
- [ ] TaskRow component with completion animation [DEP: 4.1]
- [ ] New / Edit Task Modal [DEP: 4.1, 2.6]
  - [ ] Subtasks with dynamic add/reorder
  - [ ] Link to entity search
- [ ] Task Detail View [DEP: 4.1, 2.6]
- [ ] Completed Tasks Sub-Page [DEP: 4.6]

### 4.7 Notes Page (Granola.ai Style)
- [ ] Main Notes List View [DEP: 4.1, 2.7]
  - [ ] Note cards (no heavy borders, clean look)
  - [ ] AI-powered semantic search
- [ ] NoteCard component [DEP: 4.1]
- [ ] Note Editor View (full-screen canvas) [DEP: 4.1, 2.7]
  - [ ] Clean white/gray canvas (Granola-inspired)
  - [ ] Editable inline title
  - [ ] Formatting toolbar on text selection
  - [ ] Link to Entity picker
  - [ ] Auto-save every 2 seconds
- [ ] Voice Recording in Editor [DEP: 4.7, 2.7]
  - [ ] Record button with amplitude visualization
  - [ ] Upload to Appwrite Storage
  - [ ] Display transcription inline
- [ ] AI Enhancement Flow [DEP: 4.7, 5.2]
  - [ ] "Enhance with AI" button
  - [ ] AI-generated text in gray, interleaved with original
  - [ ] Magnifying glass source tracing
- [ ] AI Sidebar (collapsible) [DEP: 4.7, 5.2]
  - [ ] Suggestions: Structure as bullets, Extract action items, Make professional, Summarize
- [ ] Inline AI Chat input [DEP: 4.7, 5.2]
- [ ] Template Selector Modal [DEP: 4.7]
- [ ] Share Note Modal (PDF export, email, copy) [DEP: 4.7]
- [ ] Filtered Notes Sub-Page [DEP: 4.7]

---

## Phase 5: Advanced Features

### 5.1 Documents Page
- [ ] Embedded Documents Section in detail views [DEP: 4.2-4.4]
  - [ ] Thumbnail grid (3 columns)
  - [ ] Quick Look preview on tap
  - [ ] Upload via file picker / camera
- [ ] Standalone Documents View [DEP: 5.1]
  - [ ] Filter bar, list/grid toggle, sort options
  - [ ] Bulk select for share/delete

### 5.2 AI Assistant
- [ ] Build `api-ai.gs` endpoint [DEP: 1.5, 1.6]
  - [ ] action=chat: Proxy to AI provider with GHL contact context injection
  - [ ] action=summarize: Pull notes/conversations, send to AI, save summary
  - [ ] action=followup: AI-generated follow-up message suggestions
  - [ ] action=draftEmail: AI email drafting from context
  - [ ] action=prioritize: AI lead ranking with reasoning
- [ ] Build Appwrite Function: `aiChatHandler` [DEP: 1.2]
- [ ] AI Orb (floating button) component [DEP: 4.1]
- [ ] AI Chat Bottom Sheet [DEP: 5.2]
  - [ ] iMessage-style chat bubbles
  - [ ] Quick suggestion chips
  - [ ] Deep link buttons in AI responses
- [ ] Voice Input Mode (tap mic → record → transcribe → send) [DEP: 5.2]
- [ ] Voice-to-Voice Mode (continuous voice conversation) [DEP: 5.2]
- [ ] Store AI conversations in Appwrite `ai_conversations`

### 5.3 Dashboard
- [ ] Build `api-dashboard.gs` endpoint [DEP: 1.5, 1.6, 2.2-2.6]
  - [ ] Aggregate: lead count by temp, active deals, total pipeline value, tasks overdue, upcoming events
- [ ] Dashboard screen (if added to nav) or stats cards on home
- [ ] Commission forecast calculation

### 5.4 Global Search
- [ ] Build `api-search.gs` endpoint [DEP: 1.5, 1.6]
  - [ ] Parallel search across contacts, opportunities, custom objects
  - [ ] Return unified results with entity type labels
- [ ] Global Search Overlay component (pull-down from any page) [DEP: 4.1]

### 5.5 Voice-to-Text Pipeline
- [ ] Build Appwrite Function: `processVoiceAudio` [DEP: 1.2]
  - [ ] Download audio from Appwrite Storage
  - [ ] Transcribe via Google Speech-to-Text API
  - [ ] Save transcription to Appwrite DB + create GHL Note
- [ ] Integrate into Notes Editor voice recording flow [DEP: 4.7]
- [ ] Integrate into AI Assistant voice input [DEP: 5.2]

---

## Phase 6: Cron Jobs & Automation

### 6.1 Apps Script Time-Driven Triggers
- [ ] Every 12 hours: Proactive GHL token refresh for all users [DEP: 1.4, 1.5]
- [ ] Daily: Sync contact last_contact_date, flag stale leads [DEP: 2.2]
- [ ] Daily: Update lead scores based on activity [DEP: 2.2]
- [ ] Hourly: Check for overdue tasks, push reminders [DEP: 2.6, 3.4]
- [ ] Weekly: Generate pipeline report per user [DEP: 2.9]
- [ ] Weekly: Commission forecast calculations [DEP: 2.9]

### 6.2 Appwrite Scheduled Functions
- [ ] Daily digest email (Appwrite Function: `dailyDigest`) [DEP: 1.2, 2.2-2.6]

---

## Phase 7: Offline, Accessibility & Polish

### 7.1 Offline Support
- [ ] Implement AsyncStorage caching for all list pages [DEP: 4.2-4.7]
- [ ] Build write queue for offline creates/updates
- [ ] Offline indicator banner
- [ ] Sync queue replay on reconnect
- [ ] Conflict resolution (server-wins with user notification)
- [ ] Offline voice recording with deferred upload

### 7.2 Accessibility
- [ ] VoiceOver labels on all interactive elements
- [ ] Dynamic Type support (all text scales with system setting)
- [ ] Minimum 44x44pt touch targets everywhere
- [ ] Color contrast audit (WCAG AA for all text)
- [ ] Reduce Motion support (disable spring animations)
- [ ] Switch Control navigability audit

### 7.3 Dark Mode
- [ ] System-aware dark mode using semantic colors
- [ ] Dark card surfaces (#2C2C2E on #1C1C1E)
- [ ] Remove shadows in dark mode (use 1pt borders)
- [ ] Test all screens in both light and dark mode

### 7.4 Performance & Security
- [ ] Token encryption audit (AES-256 for GHL tokens)
- [ ] API key rotation procedure documentation
- [ ] Rate limit handling across all endpoints
- [ ] Error monitoring setup (logging to Appwrite activity_log)
- [ ] Load test: simulate 100+ concurrent users
- [ ] Frontend bundle optimization
- [ ] Image lazy loading and caching

### 7.5 Testing
- [ ] Unit tests for all Apps Script endpoint handlers
- [ ] Unit tests for all Appwrite Functions
- [ ] Integration tests: full auth flow (both paths)
- [ ] Integration tests: provisioning flow
- [ ] Integration tests: webhook → Realtime → frontend update
- [ ] E2E tests: critical user flows (create lead → qualify → close deal)
- [ ] Manual QA pass on all pages, modals, sub-pages in both light/dark mode
