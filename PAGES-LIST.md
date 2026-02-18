# Realtor CRM - Comprehensive Pages, Sub-pages, and Modals List

This document provides a consolidated list of all required UI elements for the Realtor CRM, categorized by platform and functional module. It incorporates details from the project documentation and Stitch designs.

---

## 🎨 Design & Menu Consistency Guidelines

### General Design Principles
- **iOS-Native Feel:** Adherence to Apple Human Interface Guidelines (HIG).
- **Typography:** SF Pro text throughout.
- **Iconography:** SF Symbols only.
- **Color Palette:** Standard iOS system colors (e.g., systemBlue, systemBackground).
- **Interactive Elements:** Min touch targets 44x44pt; haptic feedback on success/error.
- **Dark Mode:** System-aware; use semantic colors (e.g., `secondaryLabel`).

### Menu & Navigation Consistency
- **Mobile Tab Bar:** Fixed 6-tab navigation (Leads, Contacts, Clients, Calendar, Tasks, Notes) with SF Symbols and badge support.
- **Navigation Bar:** Large Title (iOS style) on scroll; standard title on detail views.
- **Search Bar:** Consistent styling across all list views; includes scope buttons (e.g., All, Hot, Warm).
- **Detail View Headers:** Hero card with avatar, name, and quick action buttons (Call, Text, Email, Directions).
- **Floating Action Button (FAB):** Indigo gradient or systemBlue, used for primary "Add" actions.
- **AI Orb:** Global floating orb (48pt) for Assistant access.

---

## 📱 Mobile Platform

### 1. Authentication & Profile
- **Page: Login Screen**
  - *Components:* Logo, Email/Password fields, "Sign in with Google" button, Forgot Password link.
  - *Features:* Validation, error toasts, biometrics prompt.
- **Page: Profile & Settings**
  - *Components:* User avatar, Account info, Preferences (Dark Mode toggle, Notifications).
  - *Features:* Edit profile, Sign out.

### 2. Leads Module
- **Page: Leads Dashboard / List View**
  - *Components:* SearchBar with scopes (All/Hot/Warm/Cold), Segmented Control (By Status/By Source), Sectioned List (ContactRow), FAB (Add Lead).
  - *Features:* Pull-to-refresh, Infinite scroll, Temperature pills.
- **Page: Lead Detail View**
  - *Components:* Hero Card (Avatar + Action Row), Internal Tabs (Profile, Activity, Pipeline), Embedded Mini-views (Tasks, Properties).
  - *Features:* Log activity, View timeline, Move stages.
- **Sub-page: Filtered Leads**
  - *Features:* Bulk actions (Tag, Assign, Delete).
- **Modal: Add / Edit Lead**
  - *Components:* Personal Info, Lead Details, Property Prefs, Quick Note sections.
  - *Features:* Form validation, "Schedule Viewing" quick button.
- **Modal: AI Prioritize**
  - *Components:* AI-ranked list, Reasoning cards.
- **Modal: Convert to Client Confirmation**
  - *Features:* Stage selection, data mapping.

### 3. Contacts Module
- **Page: Contacts Directory**
  - *Components:* SearchBar with scopes (All/SOI/Vendors), Sectioned alphabetical list, A-Z Index (right edge).
  - *Features:* Identical layout to Calendar/Leads for consistency.
- **Page: Contact Detail View**
  - *Components:* Hero Card, Info sections, Interaction history.
- **Sub-page: Vendor Group**
  - *Features:* Filtered view for industry partners.
- **Modal: Add / Edit Contact**
  - *Components:* Standard contact fields.
- **Modal: Bulk Import**
  - *Features:* Scan business card, Import from iOS/CSV.

### 4. Clients & Pipeline Module
- **Page: Clients Pipeline View**
  - *Components:* Toggle (List vs. Kanban), KanbanBoard (Columns: Active, Pending, Closed).
  - *Features:* Drag-and-drop cards.
- **Page: Client Detail View**
  - *Components:* Tabs (Profile, Transactions, Documents, Activity).
- **Modal: Add / Edit Client** (Full-screen)
  - *Components:* Transaction details, commission fields.
- **Modal: Request Review**
  - *Features:* SMS/Email template selection.

### 5. Calendar Module
- **Page: Main Calendar View**
  - *Components:* Segmented Control (List/Day/Week/Month), Date Picker.
  - *Features:* List mode layout matches Contacts; Day/Week/Month grid views.
- **Page: Event Detail View**
  - *Components:* Time/Location, Attendees (Contact chips), Link to Lead/Client.
- **Modal: New / Edit Event**
  - *Components:* Attendee search, Conflict detection.

### 6. Tasks Module
- **Page: Tasks List View**
  - *Components:* Scopes (Today/Upcoming/Overdue/Completed), Section headers (Priority-colored).
  - *Features:* Checkbox animations, Swipe-to-complete (leading), Snooze (trailing).
- **Page: Task Detail View**
  - *Components:* Subtask checklist, Linked entity card.
- **Sub-page: Completed Tasks**
  - *Features:* Archived list, Swipe to restore.
- **Modal: New / Edit Task**
  - *Components:* Title, Priority (A/B/C), Subtask add/reorder, Link to Entity.

### 7. Notes Module (Granola.ai Style)
- **Page: Notes List View**
  - *Components:* SearchBar (Full-text + Semantic), Note Cards (no borders, clean text preview).
  - *Features:* AI Sparkle badge for enhanced notes.
- **Page: Note Editor View** (Full-screen Canvas)
  - *Components:* White/Gray canvas, Editable title, Formatting toolbar, Voice Record button (Pulsing).
  - *Features:* Auto-save (2s), AI Enhancement button, Gray interleaved AI text.
- **Sub-page: Filtered Notes**
  - *Features:* Tag-based filtering.
- **Modal: Template Selector**
  - *Components:* Grid view of templates (Discovery, Listing, etc.).
- **Modal: Share Note**
  - *Features:* Export to PDF/Email/Clipboard.

### 8. Property Module
- **Page: Property Listings**
  - *Components:* SearchBar, Grid/List toggle, Filter chips (Price, Beds, Baths).
  - *Features:* Interactive map view, saved searches.
- **Page: Listing Details**
  - *Components:* Image gallery, Property specs, Map, Contact agent button.

### 9. AI Assistant (Global)
- **Modal: AI Chat Bottom Sheet**
  - *Components:* iMessage-style bubbles, Suggestion chips.
  - *Features:* Contextual queries, Voice mode toggle.
- **Modal: Voice Input Mode**
  - *Components:* Full-screen waveform viz.

---

## 🖥️ Desktop Platform

### 1. Agent Command Centers
- **Page: AI Agent Desktop Command Center**
  - *Components:* High-density dashboard, Agent status monitors, Real-time telemetry.
- **Page: RealtyFlow CRM Dashboard**
  - *Components:* Performance charts, Pipeline health, Daily schedule overview.
- **Page: Agent Inbox & Progress** (Monitoring View)
  - *Components:* Activity streams, Milestone tracking.

### 2. Management Workspaces
- **Page: Contact Directory (Desktop)**
  - *Components:* High-density table, Sidebar filters, Quick action tooltips.
- **Page: Real Estate Deal Pipeline (Desktop)**
  - *Components:* Wide-screen Kanban board, Summary cards.
- **Page: Agent Detail Workspace**
  - *Components:* Multi-pane view (Selection list + Main detail + Sidebar activity).
- **Page: Project Detailed Overview**
  - *Components:* Objective lists, resource allocation charts.
- **Page: Project Objectives Kanban Board**
  - *Components:* Strategy-focused pipeline.

### 3. Intelligence & Operations
- **Page: Tasks & Bug Intelligence**
  - *Components:* Integrated task list and developer/bug tracking tools.
- **Page: Global Schedule & Slot Management**
  - *Components:* Full-screen calendar with drag-and-drop resource management.

---

## 📎 Common Utility Views (Embedded & Standalone)
- **Documents Section:** 3-col thumbnail grid (Embedded) or Standalone List with filters.
- **Conversations Thread:** Unified SMS/Email/Call log thread (Embedded in Details) or Standalone Recents list.
