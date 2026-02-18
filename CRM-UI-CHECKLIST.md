# Realtor CRM UI Design Checklist

This document serves as a checklist for the frontend designer. Each screen should have a corresponding design in [Stitch](https://stitch.withgoogle.com). Once a screen is designed, please paste the Stitch link in the "Stitch Link" column and mark the status as "Complete".

## 1. Dashboard
| Type | Screen Name | Description | Status | Stitch Link |
| :--- | :--- | :--- | :--- | :--- |
| Page | Main Dashboard | Overview of lead counts, active deals, pipeline value, and tasks. | [ ] Not Started | |
| Sub-Page | Commission Forecast | Detailed breakdown of expected commission based on opportunities. | [ ] Not Started | |

## 2. Leads
| Type | Screen Name | Description | Status | Stitch Link |
| :--- | :--- | :--- | :--- | :--- |
| Page | Leads List | Searchable list with scope filters (All/Hot/Warm/Cold). | [ ] Not Started | |
| Page | Lead Detail | Hero card, tabs for Profile/Activity/Pipeline, embedded mini-views. | [ ] Not Started | |
| Modal | Add / Edit Lead | Form for personal info, property prefs, and quick notes. | [ ] Not Started | |
| Modal | Convert to Client | Confirmation dialog with transition options. | [ ] Not Started | |
| Modal | AI Prioritize | AI-generated lead ranking with reasoning overlay. | [ ] Not Started | |
| Sub-Page | Filtered Leads | Bulk action view for specific lead segments. | [ ] Not Started | |

## 3. Contacts (SOI & Vendors)
| Type | Screen Name | Description | Status | Stitch Link |
| :--- | :--- | :--- | :--- | :--- |
| Page | Contacts List | Sectioned list by contact type with alphabetical index. | [ ] Not Started | |
| Page | Contact Detail | Interaction history and related leads/clients sections. | [ ] Not Started | |
| Modal | Add / Edit Contact | Standard contact entry form. | [ ] Not Started | |
| Modal | Bulk Import | Options for iOS Contacts, CSV, or Business Card scan. | [ ] Not Started | |
| Sub-Page | Vendor Group | Dedicated view for managing service providers. | [ ] Not Started | |

## 4. Clients (Active Transactions)
| Type | Screen Name | Description | Status | Stitch Link |
| :--- | :--- | :--- | :--- | :--- |
| Page | Clients List (List) | List view with transaction stage pills. | [ ] Not Started | |
| Page | Clients List (Board)| Kanban board with drag-and-drop cards for pipeline stages. | [ ] Not Started | |
| Page | Client Detail | Tabs: Profile, Transactions, Documents, Activity. | [ ] Not Started | |
| Modal | Add / Edit Client | Full-screen form for transaction-specific details. | [ ] Not Started | |
| Modal | Request Review | Prompt to send review request link to client. | [ ] Not Started | |

## 5. Calendar
| Type | Screen Name | Description | Status | Stitch Link |
| :--- | :--- | :--- | :--- | :--- |
| Page | Calendar Main | Toggleable views: List, Day, Week, Month. | [ ] Not Started | |
| Page | Event Detail | Full view of appointment details and attendees. | [ ] Not Started | |
| Modal | New / Edit Event | Event creation with attendee search and conflict detection. | [ ] Not Started | |

## 6. Tasks
| Type | Screen Name | Description | Status | Stitch Link |
| :--- | :--- | :--- | :--- | :--- |
| Page | Tasks Main | Scopes: Today, Upcoming, Overdue, Completed. | [ ] Not Started | |
| Page | Task Detail | Checklist, linked entity card, and snooze options. | [ ] Not Started | |
| Modal | New / Edit Task | BottomSheet with subtasks and entity linking. | [ ] Not Started | |
| Sub-Page | Completed Tasks | Archived list with swipe-to-restore functionality. | [ ] Not Started | |

## 7. Notes (Granola.ai Style)
| Type | Screen Name | Description | Status | Stitch Link |
| :--- | :--- | :--- | :--- | :--- |
| Page | Notes List | Clean cards with AI semantic search bar. | [ ] Not Started | |
| Page | Note Editor | Full-screen canvas, auto-save, formatting toolbar. | [ ] Not Started | |
| Modal | Template Selector | Grid of templates (Discovery, Listing, etc.). | [ ] Not Started | |
| Modal | Share Note | iOS-style share sheet for PDF/Text export. | [ ] Not Started | |
| Sub-Page | Filtered Notes | Grouped views of notes by entity or tag. | [ ] Not Started | |
| Overlay | Voice Recording | Pulsing amplitude visualization during recording. | [ ] Not Started | |

## 8. AI Assistant
| Type | Screen Name | Description | Status | Stitch Link |
| :--- | :--- | :--- | :--- | :--- |
| Component| AI Orb | Floating global action button with pulsing glow. | [ ] Not Started | |
| Modal | AI Chat | BottomSheet with iMessage-style bubbles and chips. | [ ] Not Started | |
| Overlay | Voice Input | Full-screen waveform overlay for transcription. | [ ] Not Started | |

## 9. Global / Shared components
| Type | Screen Name | Description | Status | Stitch Link |
| :--- | :--- | :--- | :--- | :--- |
| Overlay | Global Search | Pull-down search across all entities. | [ ] Not Started | |
| Component| Navigation Bar | Large title with adaptive buttons. | [ ] Not Started | |
| Component| Tab Bar | 6-tab navigation with badge support. | [ ] Not Started | |
| Component| Empty State | Illustration and CTA for empty lists. | [ ] Not Started | |
| Component| Skeleton Loader | Shimmer effects for loading states. | [ ] Not Started | |
| Component| Offline Banner | Notification banner for connectivity status. | [ ] Not Started | |
| Component| Document Grid | 3-column thumbnail grid for attachments. | [ ] Not Started | |


## 10. UI Kit / Shared Components
| Type | Screen Name | Description | Status | Stitch Link |
| :--- | :--- | :--- | :--- | :--- |
| Component| Contact Row | Avatar, name, subtitle, badges, swipe actions. | [ ] Not Started | |
| Component| Task Row | Checkbox, title, due date, entity badge, priority border. | [ ] Not Started | |
| Component| Timeline Item | Activity feed entries (Calls, SMS, Emails, Notes). | [ ] Not Started | |
| Component| Kanban Card | Pipeline stage card with lead name and deal value. | [ ] Not Started | |
| Component| Note Card | Minimal card with title, preview, and AI badge. | [ ] Not Started | |
| Component| FAB | Floating Action Button (Indigo gradient). | [ ] Not Started | |
| Component| Pill Badge | Status/Type indicator (Hot, Warm, Lead, Client). | [ ] Not Started | |
| Component| Action Buttons| Call, Text, Email, Directions row. | [ ] Not Started | |
| Component| Segmented Control| List/Board, Day/Week/Month, etc. | [ ] Not Started | |
| Component| Toast | Success/Error/Syncing notifications. | [ ] Not Started | |
