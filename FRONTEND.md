# 🎨 FRONTEND.md — Frontend Architecture & Component Reference

> iOS-first design language. Apple HIG compliant. SF Pro + SF Symbols.
> Mobile: React Native. Web: Next.js PWA. Desktop: Browser.

---

## 1. Design System

### 1.1 Color Palette

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Primary | `#007AFF` | `#0A84FF` | Buttons, links, FAB, active tabs, selection |
| Background | `#F2F2F7` | `#1C1C1E` | Page backgrounds |
| Card/Surface | `#FFFFFF` | `#2C2C2E` | Cards, modals, inputs |
| Text Primary | `#000000` | `#FFFFFF` | Headings, body |
| Text Secondary | `#8E8E93` | `#8E8E93` | Subtitles, timestamps, placeholders |
| Separator | `#C6C6C8` | `#38383A` | Table separators, dividers |
| Destructive | `#FF3B30` | `#FF453A` | Delete, overdue, errors |
| Success | `#34C759` | `#30D158` | Completed, closed-won |
| Warning | `#FF9500` | `#FF9F0A` | Warm leads, deadlines |
| Priority A | `#34C759` | `#30D158` | Green pill badge |
| Priority B | `#FF9500` | `#FF9F0A` | Orange pill badge |
| Priority C | `#FF3B30` | `#FF453A` | Red pill badge |
| AI Accent | `#5856D6` | `#5E5CE6` | AI features, orb, enhance buttons |

### 1.2 Typography (SF Pro)

| Element | Font | Size | Weight |
|---------|------|------|--------|
| Large Title | SF Pro Display | 34pt | Bold |
| Title 1 | SF Pro Display | 28pt | Bold |
| Title 2 | SF Pro Display | 22pt | Bold |
| Title 3 | SF Pro Display | 20pt | Semibold |
| Headline | SF Pro Text | 17pt | Semibold |
| Body | SF Pro Text | 17pt | Regular |
| Callout | SF Pro Text | 16pt | Regular |
| Subheadline | SF Pro Text | 15pt | Regular |
| Footnote | SF Pro Text | 13pt | Regular |
| Caption 1 | SF Pro Text | 12pt | Regular |
| Caption 2 | SF Pro Text | 11pt | Regular |

### 1.3 Spacing & Layout

- **Base grid:** 4pt. All spacing = multiples of 4 (8, 12, 16, 20, 24, 32, 40, 48).
- **Content margins:** 16pt horizontal on all list views.
- **Section spacing:** 32pt between major sections, 16pt between related items.
- **Card corner radius:** 10pt (grouped inset). 12pt for modals.
- **Card shadow (light):** 0 2pt blur 8pt `rgba(0,0,0,0.08)`. No shadow in dark mode — use 1pt border `#38383A`.
- **Safe areas:** Respected on all edges (notch, home indicator, status bar).

---

## 2. Navigation Architecture

### 2.1 Tab Bar (Root)

| Tab | Icon (Inactive) | Icon (Active) | Badge |
|-----|-----------------|---------------|-------|
| Leads | `person.badge.plus` | `person.badge.plus.fill` | New leads today |
| Contacts | `person.2` | `person.2.fill` | — |
| Clients | `person.3` | `person.3.fill` | Active deals |
| Calendar | `calendar` | `calendar.fill` | Today's events |
| Tasks | `checklist` | `checklist.fill` | Overdue count (red) |
| Notes | `square.and.pencil` | `square.and.pencil.fill` | — |

- Active: `#007AFF`. Inactive: `#8E8E93`.
- Badge: Standard iOS red circle with white count.
- Haptic: Light impact on switch. Fill transition 0.15s.

### 2.2 Navigation Stacks

Each tab maintains its own stack. Push = right-to-left slide. Modals = bottom-up sheet.

| Tab | Stack | Modals |
|-----|-------|--------|
| Leads | List → Detail (Profile/Activity/Pipeline tabs) → Filtered Sub-Page | Add/Edit Lead, Convert to Client, AI Prioritize |
| Contacts | List → Detail → Vendor Group Sub-Page | Add/Edit Contact, Bulk Import |
| Clients | List (toggle: List/Pipeline) → Detail (Profile/Transactions/Documents/Activity tabs) | Add/Edit Client, Request Review |
| Calendar | Main (List/Day/Week/Month) → Event Detail | New/Edit Event |
| Tasks | List → Detail → Completed Sub-Page | New/Edit Task |
| Notes | List → Editor (full-screen) → Filtered Sub-Page | Template Selector, AI Enhance, Share Note |

### 2.3 Global Overlays

- **AI Agent Orb:** Bottom-right on every page (48pt circle, indigo gradient `#5856D6→#007AFF`, sparkles icon). Tap = chat sheet. Long-press = voice input.
- **Global Search:** Pull-down from any list = universal cross-entity search.
- **Quick Actions:** 3D Touch / long-press app icon: "New Lead", "New Task", "New Note".

---

## 3. Shared Component Library

### 3.1 SearchBar

```
Props: placeholder, scopes[], activeScope, onScopeChange, onSearch, showCancel
Visual: 36pt height, 10pt radius, #E5E5EA fill, magnifying glass left.
        Scope pills below as segmented bar.
Behavior: Debounce 300ms. Cancel button on focus. Scope change re-filters.
```

### 3.2 ContactRow

```
Props: avatar, name, subtitle, badges[], rightText, onPress, swipeActions[], chevron
Layout: 76pt height. 40x40 circle avatar (left). Name 17pt Bold + subtitle 15pt gray (center).
        Badges as pills (right). Chevron far-right. Separator inset 76pt.
Used in: Leads, Contacts, Clients lists.
```

### 3.3 FAB (Floating Action Button)

```
Position: 16pt from right, 16pt above tab bar.
Size: 56x56pt blue circle. White "plus" icon 24pt.
Animation: Spring bounce on appear. Scale 0.9x on press. Medium haptic.
Shadow: 0 4pt blur 12pt rgba(0,122,255,0.3).
```

### 3.4 PillBadge

```
Props: label, color (green|orange|red|blue|gray|purple), size (sm 20pt|md 24pt)
Visual: Capsule shape. 10% opacity fill, full-saturation text. 6pt horizontal pad.
Font: Caption 2 (11pt Semibold).
```

### 3.5 BottomSheetModal

```
Props: detent (small 25%|medium 50%|large 85%|full 100%), title, onCancel, onDone, isDoneDisabled, children
Header: 44pt with grabber handle (36×5pt, centered top). Cancel (left), title (center), Done (right, blue).
Dismiss: Swipe down, tap outside (when not full), Cancel button.
Keyboard: Content scrolls up when keyboard appears.
```

### 3.6 SectionHeader

```
Visual: 13pt SF Pro, UPPERCASE, #8E8E93. 16pt left padding, 8pt bottom.
Optional: Inline count badge (e.g., "HOT LEADS (12)") in blue.
```

### 3.7 ActionButtonRow

```
Layout: Horizontal equal-distribution row of circular icon buttons.
Each button: 44x44pt circle, #F2F2F7 fill, SF Symbol 24pt #007AFF center.
Label: 11pt gray caption below. Minimum 16pt gap.
Actions: Call, Text, Email, Directions.
```

### 3.8 TimelineItem

```
Layout: Vertical line (2pt #C6C6C8 left) with colored 8pt dot at each entry.
Content: Timestamp (caption, gray) + activity text (body) + optional preview card.
Dot colors: Blue=call, Green=text, Orange=email, Purple=AI, Gray=note.
```

### 3.9 EmptyState

```
Layout: Centered. SF Symbol 48pt 30% gray + Title 20pt Semibold + Subtitle 15pt gray + optional CTA button.
Examples: "No Leads Yet" (person.badge.plus), "No Tasks Today" (checklist).
```

### 3.10 SwipeAction

```
Props: label, icon (SFSymbol), color, side (leading|trailing), isDestructive
Behavior: Full swipe triggers destructive action. Partial reveals button.
```

### 3.11 Additional Components

| Component | Category | Used In |
|-----------|----------|---------|
| TabBar | Navigation | Global |
| NavigationBar | Navigation | All list pages |
| AlphabeticalIndex | Lists | Contacts (A-Z sorted) |
| EventRow | Lists | Calendar list mode |
| TaskRow | Lists | Tasks (checkbox + animation) |
| NoteCard | Lists | Notes (clean, no borders) |
| HeroCard | Detail | All detail views (avatar + info) |
| InternalTabBar | Detail | Lead Detail, Client Detail |
| ProgressStepper | Detail | Pipeline stages (horizontal) |
| MiniTaskList | Detail | Embedded task previews |
| MiniEventList | Detail | Embedded event previews |
| PropertyCardScroll | Detail | Horizontal property cards |
| MonthGrid | Calendar | Month view |
| DayTimeline | Calendar | Day view (24hr) |
| WeekGrid | Calendar | Week view |
| EventBlock | Calendar | Day/week colored blocks |
| KanbanBoard | Pipeline | Clients pipeline mode |
| KanbanColumn | Pipeline | Pipeline columns |
| KanbanCard | Pipeline | Draggable client cards |
| NoteCanvas | Notes | Editor (Granola-style) |
| AIEnhanceButton | Notes | "Enhance with AI" button |
| AISidebar | Notes | Collapsible suggestions |
| VoiceRecorder | Notes/AI | Recording with amplitude viz |
| TemplateCard | Notes | Template selector grid |
| AIOrb | AI | Floating global button |
| AIChatSheet | AI | Chat bottom sheet |
| ChatBubble | AI/Convos | iMessage-style messages |
| VoiceWaveform | AI | Voice recording visualization |
| DeepLinkButton | AI | Tappable links in AI responses |
| DocThumbnailGrid | Documents | 3-col file thumbnails |
| FileUploader | Documents | File picker integration |
| Toast | Feedback | Success/error notifications |
| UndoSnackbar | Feedback | Post-destructive undo |
| OfflineBanner | Feedback | Offline indicator |
| SkeletonLoader | Feedback | List loading states |

---

## 4. Page Specifications

### 4.1 Leads Page

#### Main List View

- **Nav bar:** Large title "Leads". Right: filter icon (`line.3.horizontal.decrease.circle`).
- **Search scopes:** All · Hot · Warm · Cold · By Source
- **Segmented control:** "By Status" | "By Source" (controls section grouping)
- **List:** Grouped inset UITableView. Section headers: "Hot Leads (12)".
- **Row (76pt):** Avatar 40×40 (blue ring for hot) · Name 17pt Bold · Subtitle "Buyer Lead • Timeline 30 days" · Priority pill (A/B/C) · Timestamp "2d ago" · Chevron
- **Swipe leading:** Call (green), Text (blue). **Trailing:** Archive (gray), Convert to Client (blue).
- **FAB:** Add Lead. **Pull-to-refresh** with "Last synced 3m ago".
- **Empty state:** "No Leads Yet" + person.badge.plus icon + "Add Lead" CTA.

#### Lead Detail View (Push)

- **Hero card:** 80×80 avatar, name, subtitle, ActionButtonRow (Call/Text/Email/Directions)
- **Internal tabs:** Profile | Activity | Pipeline
  - **Profile:** Grouped rows — phone, email, address, source, type, temperature, score, timeline, tags, budget, areas, property prefs
  - **Activity:** Chronological TimelineItem feed (calls, texts, emails, notes, tasks, AI)
  - **Pipeline:** Horizontal ProgressStepper — Inquiry → Qualified → Showing → Offer → Under Contract → Closed
- **Embedded mini-views:** Upcoming Tasks (3 rows), Linked Events (3 rows), Linked Properties (horizontal scroll)
- **Bottom toolbar:** Add Note | Create Task | Log Call
- **Long-press context menu:** Share Contact, Mark VIP, Assign Agent, Convert to Client

#### Modals

| Modal | Presentation | Key Fields |
|-------|-------------|------------|
| Add/Edit Lead | BottomSheet (large, 85%) | Personal Info, Lead Details (type, source, timeline, temp, tags), Property Prefs (budget, areas, beds/baths), Quick Note. Bottom: "Quick Add Task" + "Schedule Viewing" |
| Convert to Client | Alert dialog | Confirmation with data preview. Cancel / Convert & Open Client |
| AI Prioritize | Full-screen | Ranked list with confidence scores, reasoning accordions, "Apply to List" button |

#### Filtered Leads Sub-Page (Push)

- Dynamic title: "Hot Buyer Leads — 8 results" with dismissible filter chips.
- Bulk select mode on long-press: checkboxes + Bulk Actions toolbar (Archive All, Tag All, Assign Task).

---

### 4.2 Contacts Page

Identical layout structure to Calendar for zero-learning-curve cross-navigation.

#### Main List View

- **Search scopes:** All · SOI · Vendors · Top Referrers
- **Sections:** By contact type (Lenders, Inspectors, SOI, Other Agents, etc.)
- **Row:** Avatar + Name + Role subtitle ("Preferred Lender • First National Bank") + Role badge icon + Last touched date
- **Alphabetical index** on right edge (A–Z).
- **Swipe leading:** Call (green), Email (blue). **Trailing:** Schedule Meeting (blue), Archive (gray).

#### Contact Detail View (Push — mirrors Calendar Event Detail)

- Hero card + ActionButtonRow
- Sections: Info, Interaction History, Related Leads/Clients (horizontal scroll avatars)
- Bottom toolbar: Add Task | Add Note | Refer to Client

#### Modals

| Modal | Key Details |
|-------|------------|
| Add/Edit Contact | Role picker (with custom), Company, Service Category multi-select, Preferred tags, Star rating for vendors, Notes |
| Bulk Import | Action sheet: Import from iOS Contacts · Import CSV · Scan Business Card (camera) |

#### Vendor Group Sub-Page

- Triggered by tapping a section header. Flat list with star ratings + Last Referred date. Sort by Name/Rating/Last Used.

---

### 4.3 Clients Page

#### Main List View

- **Search scopes:** All · Active · Past · VIP
- **Segmented control:** List | Pipeline
- **List mode:** ContactRow with transaction stage pill ("Under Contract – Closing Mar 5"). Thin colored arc below avatar = deal completion %.
- **Pipeline mode:** Horizontal Kanban. Column headers = stage name + count + total $. Cards = name, avatar, property, $, days in stage. Drag-and-drop with haptic + glow on valid drop. Snap-to-column scroll.

#### Client Detail View (Push)

- **Tabs:** Profile | Transactions | Documents | Activity
  - **Profile:** Client-specific fields (type, property address, price, closing date, commission)
  - **Transactions:** Vertical stepper timeline with key dates. Financial summary card (contract price, commission rate, estimated commission).
  - **Documents:** 3-column PDF thumbnail grid. Tap = Quick Look. Upload via "+" card.
  - **Activity:** Same TimelineItem feed.

#### Modals

| Modal | Key Details |
|-------|------------|
| Add/Edit Client | Full-screen. Personal Info, Transaction Details (address + MapKit, list/offer price, closing date), Documents upload, Pipeline Stage, Tags |
| Request Review | Action sheet with templates: Google Review, Zillow, RateMyAgent, Custom. Auto-prompted after Closed Won. |

---

### 4.4 Calendar Page

Identical list-mode layout to Contacts page.

#### Main View

- **Segmented control:** List | Day | Week | Month
- **Search scopes:** All · Clients · Leads · Personal
- **List mode:** Sectioned by date ("Today", "Tomorrow", etc.). Row: Time (bold) + Title + Location + Attendee avatars (3 + overflow). 3pt left border color-coded (Blue=meetings, Green=showings, Orange=follow-ups, Purple=open houses).
- **Day view:** 24hr vertical timeline. Colored event blocks. Red current-time indicator.
- **Week view:** 7-column grid. Horizontal scroll for weeks.
- **Month view:** iOS grid. Colored dots per date. Tap date → zoom to Day.
- **"Today" button** in nav bar animates to current date.

#### Event Detail View (Push — mirrors Contact Detail)

- Hero: Large time + date + location with map snippet. Attendees list (tap = profile preview). Attached notes + linked tasks.

#### New/Edit Event Modal

- Fields: Title, Starts/Ends (wheel picker), Location (MapKit autocomplete), Attendees (multi-select from all entities), Calendar type, Notes, Repeat, Alert.
- Conflict detection: yellow inline banner on overlap.

---

### 4.5 Tasks Page

Apple Reminders-inspired.

#### Main List View

- **Search scopes:** Today · Upcoming · Overdue · Completed
- **Sections:** Overdue (red header + ⚠️), Today (blue), This Week, Later
- **Row (68pt):** Checkbox 24×24 (gray outline → filled blue check on tap, 0.3s draw animation + haptic) · Title 17pt (strikethrough + gray on complete) · Due time 13pt ("Overdue 2 days" in red) · Entity badge pill (contact name + mini avatar) · 3pt left border (priority color)
- **Swipe leading:** Complete (green, full-swipe triggers). **Trailing:** Snooze 1 Day (orange), Delete (red).

#### Task Detail View (Push)

- Subtask checklist with checkboxes. Linked entity card. Inline mini calendar. Snooze buttons ("1 Day" / "1 Week"). Notes section.

#### New/Edit Task Modal (BottomSheet medium)

- Fields: Title, Due Date/Time, Priority (A/B/C segmented), Link To (entity search), Subtasks (dynamic add + drag reorder), Notes, Reminder.

#### Completed Tasks Sub-Page

- Archived list with completion dates. Swipe to restore. Bulk delete via edit mode.

---

### 4.6 Notes Page (Granola.ai Style)

Deliberately breaks from iOS Contacts/Calendar pattern. Clean, minimal, AI-enhanced canvas.

#### Main Notes List View

- **Search:** Full-text + AI semantic ("Search or ask anything in your notes...")
- **Note cards:** Title 17pt Bold + 2-line preview + Entity chip + Date + AI badge (sparkles if enhanced). White cards on #F2F2F7, 10pt radius, 1pt #E5E5EA border. 8pt spacing. No heavy borders.

#### Note Editor View (Full-Screen Canvas — Core Granola Experience)

- **Top toolbar:** Back · Editable title (22pt Bold) · Template button · Voice Record (red mic, pulses when active)
- **Canvas:** Infinite scroll white area. 17pt SF Pro Regular black text. No rulers, margins, distractions.
- **Bottom:** "Enhance with AI" full-width blue button (50pt, rounded). Below: inline AI chat input.
- **Right sidebar (collapsible):** AI suggestions — Structure as bullets, Extract action items, Make professional, Summarize in 3 bullets, Translate.

**Writing:**
- Auto-save every 2s ("Saved" green checkmark, 1s fade).
- Formatting toolbar on text selection: Bold, List, Indent, Link, Attach Photo/File.
- Link to Entity picker (search, selected entity = chip at top).

**Voice Recording:**
- Red mic → pulsing amplitude viz + timer → stop → upload to Appwrite → transcription inline (gray italic). Speaker icon replays original audio.

**AI Enhancement Flow (Post-Entry):**
1. User writes raw notes (messy, shorthand, incomplete).
2. Taps "Enhance with AI". Loading spinner 2–4s.
3. AI content appears below/interleaved: original = BLACK, AI-generated = SOFT GRAY (`#8E8E93`), slightly indented.
4. Magnifying glass icon per AI line → tap highlights source text from original.

**Inline AI Chat:**
- Floating input at bottom. Natural language: "make next steps bolder", "add section about financing", "who was the lender mentioned?"

#### Templates (Grid Modal, 2 columns)

| Template | Pre-filled Sections |
|----------|-------------------|
| Client Discovery Call | Key Details, Needs & Wants, Budget, Timeline, Action Items |
| Listing Appointment | Property Details, Seller Motivation, Pricing Strategy, Marketing Plan, Next Steps |
| Open House Recap | Attendance, Feedback, Hot Leads, Follow-Up Actions |
| Property Showing | Property Info, Client Reaction, Pros/Cons, Comparison |
| Vendor Meeting | Vendor Details, Service, Pricing, Referral Potential |
| Custom | Blank with optional headers |

#### Share Note Modal (iOS share sheet)

- Export as PDF, plain text, email, copy to clipboard.

---

### 4.7 AI Agent / Assistant (Global)

#### Floating Orb

- 48×48pt circle, indigo gradient, sparkles icon. Floating pulse (1.0→1.05, 2s). Glows brighter on new suggestion. Tap = chat. Long-press = voice.
- Present on all pages except full-screen Note Editor (moves to toolbar).

#### AI Chat Bottom Sheet (Large detent, expandable)

- Header: "AI Assistant" + sparkles + close (X).
- Greeting: "What can I help with today?"
- Suggestions row: horizontal scroll chips ("Show hot leads", "Draft email", "Summarize notes", "Today's schedule").
- Chat: iMessage bubbles. User = right, blue. AI = left, gray.
- Input: text field + mic icon + send button.

#### Voice Input Mode

- Tap mic → fullscreen overlay. Large pulsing waveform. "Listening..." text. Tap to stop → transcription in input field (editable).

#### Voice-to-Voice Mode

- Long-press mic (or toggle in settings). User speaks → real-time transcription → AI response → auto-play TTS audio. Continues until switched to text.

#### Contextual Capabilities

| Query | Sources | Response |
|-------|---------|----------|
| "Show all hot leads closing this month" | GHL Contacts, Custom Fields | Inline list with deep links |
| "Draft email to John's lender" | GHL Contact + Custom Fields | Compose sheet |
| "Summarize last 3 notes for Sarah" | GHL Notes | Formatted summary |
| "Reschedule my 2pm viewing" | GHL Calendar Events | Event + inline time picker |
| "What tasks are overdue?" | GHL Tasks | Task list with checkboxes |
| "Generate client report for the Smiths" | Contacts + Notes + Tasks + Opps | PDF via Appwrite Function |
| "Commission expected this month?" | GHL Opportunities | Calculated total + breakdown |

Deep link buttons in responses: "Open in Calendar", "View Lead", "Create Task", "Send Text".

---

## 5. Documents & Conversations (Embedded + Standalone)

### 5.1 Documents

- **Embedded (in detail views):** 3-col thumbnail grid. Tap = Quick Look. Upload via "+" card (Files app, Camera, Photo Library). Type badge: Contract, Disclosure, Inspection, etc.
- **Standalone view:** Push from "See All". Filter bar (All/Contracts/Disclosures/etc.), list/grid toggle, sort by date/name/type, bulk select.
- **Data flow:** Upload → Appwrite Storage → metadata in Appwrite DB with GHL contactId. GHL Proposals API merged in UI.

### 5.2 Conversations

- **Embedded (Activity tab):** iMessage-style bubbles. Outbound = right, blue. Inbound = left, gray. Shows SMS, Email (collapsed), Call logs (duration + recording). Quick reply input bar (type selector: SMS/Email).
- **Standalone view:** Thread list sorted by recency. Avatar + name + last message preview + timestamp + unread badge. Tap → full thread.

---

## 6. State Management

### 6.1 Store Architecture (Zustand)

| Slice | Data | Source | Cache |
|-------|------|--------|-------|
| `auth` | Session, tokens, role | Appwrite Auth | Keychain/SecureStore |
| `leads` | Lead list, filters, search | Apps Script api-leads | Memory + AsyncStorage, 5min TTL |
| `contacts` | Contact list by type | Apps Script api-contacts | Memory + AsyncStorage, 5min TTL |
| `clients` | Client list, pipeline opps | Apps Script api-clients | Memory + AsyncStorage, 5min TTL |
| `calendar` | Events by date range | Apps Script api-calendar | Memory, 2min TTL |
| `tasks` | Tasks by status/priority | Apps Script api-tasks | Memory + AsyncStorage, 2min TTL |
| `notes` | Note list, editor state | Apps Script api-notes + Appwrite | Memory + local draft auto-save |
| `ai` | Chat history, conversation | Appwrite ai_conversations | Memory (load last 50) |
| `notifications` | Queue, badge counts | Appwrite Realtime | Memory + persisted badges |
| `ui` | Active tab, modals, loading | Local only | Memory only |

### 6.2 Data Flow Pattern

```
User Action
  → Dispatch to store
    → Store calls Apps Script endpoint (POST with Appwrite JWT)
      → Apps Script resolves user → GHL token
        → GHL API call
      ← Response normalized
    ← Store updated
  ← UI re-renders
```

- **Optimistic updates:** Task complete, tag add → UI updates immediately. Reverts on API error with toast.
- **Realtime:** Appwrite WebSocket pushes sync_events → store auto-merges without reload.

### 6.3 API Client

- Single module wrapping fetch/Axios.
- Appwrite JWT in `Authorization` header for all Apps Script calls.
- POST with JSON body (`action` + params) for Apps Script.
- Retry 3x with exponential backoff on 429/500.
- Offline queue: failed writes stored in AsyncStorage, replayed on reconnect.

---

## 7. Offline Support

- **Cached reads:** Last-fetched list per page in AsyncStorage with TTL.
- **Stale indicator:** Cached items at 0.7 opacity + "Offline" badge.
- **Write queue:** Creates/updates offline → queued → badge shows pending count → replayed on reconnect.
- **Conflicts:** Server-wins. User notified of conflicts.
- **Voice notes:** Recorded offline, saved locally, uploaded + transcribed on reconnect.
- **Banner:** Gray banner at top: "You're offline. Changes will sync when connected."

---

## 8. Accessibility & Dark Mode

### 8.1 Accessibility

- **VoiceOver:** All elements labeled (e.g., "Lead: John Smith, Hot Buyer, Last interacted 2 days ago"). Custom actions for swipe gestures.
- **Dynamic Type:** All text scales. Layouts reflow. Min touch targets: 44×44pt.
- **Color contrast:** WCAG AA (4.5:1 body, 3:1 large). Tested both modes.
- **Reduce Motion:** Cross-fades replace spring bounces and parallax.
- **Switch Control:** Full navigability. Focus order = visual order.

### 8.2 Dark Mode

- System-aware (follows iOS setting). Optional in-app override.
- Semantic system colors throughout (systemBackground, label, secondaryLabel, separator).
- Cards: `#2C2C2E` on `#1C1C1E`. Shadows → 1pt `#38383A` borders.
- AI Orb glows brighter. Notes Editor: optional "Warm" dark (`#1E1B18` background).

---

## 9. AI-Assisted Frontend Development (Stitch by Google)

AI agents have access to the **Stitch by Google** MCP toolset to accelerate frontend development and UI consistency.

### Capabilities
- **Screen Generation:** Agents can generate entire page screens from natural language descriptions using `stitch_generate_screen_from_text`.
- **UI Edits:** Existing screens can be modified or updated using `stitch_edit_screens` to ensure alignment with design specifications.
- **Variant Generation:** Multiple design variants can be generated using `stitch_generate_variants` for A/B testing or design exploration.

### Workflow
When building new UI components or screens, agents should first check if a Stitch prototype can be generated to serve as a baseline, then refine the code to match the project's React Native / Next.js architecture.
