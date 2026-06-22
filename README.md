# Legal Consultation Platform

Frontend prototype for a bilingual legal consultation application. Users can chat with a legal assistant, browse lawyers, book consultations, and manage basic preferences. The application runs entirely in the browser with mock data and simulated authentication.

**Package name:** `legal-consultation-frontend`  
**Version:** 0.1.0

### Documentation

| Document | Description |
|----------|-------------|
| [README.md](./README.md) | Project overview, setup, and feature reference |
| [docs/SDD.md](./docs/SDD.md) | Software Design Document — architecture, data design, security |
| [docs/TECHNICAL.md](./docs/TECHNICAL.md) | Technical documentation — diagrams, component relationships, pipelines |

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [Project Structure](#3-project-structure)
4. [Pages Documentation](#4-pages-documentation)
5. [Components Documentation](#5-components-documentation)
6. [Routing Documentation](#6-routing-documentation)
7. [Context and State Management](#7-context-and-state-management)
8. [Language System](#8-language-system)
9. [Mock Data](#9-mock-data)
10. [Backend Integration Preparation](#10-backend-integration-preparation)
11. [Future Improvements](#11-future-improvements)
12. [Installation and Running Guide](#12-installation-and-running-guide)

---

## 1. Project Overview

### Purpose

The application provides a client-facing interface for legal consultation services. It demonstrates the full user journey—from anonymous access through authenticated use—including AI-assisted chat, lawyer discovery, consultation booking, and account management. No backend is connected; all interactions are simulated for UI/UX validation and handoff to a development team.

### Main Features

| Feature | Description |
|---------|-------------|
| **Incognito mode** | Access chat without creating an account. Lawyer features are unavailable. |
| **Authentication (simulated)** | Login and signup set a mock session. Credentials are not validated. |
| **Legal chat** | Message interface with seed conversation and canned system replies. |
| **Conversation history** | Static list of past conversations (mock data). |
| **Lawyer directory** | Searchable, filterable list of lawyers by name and consultation type. |
| **Lawyer profiles** | Contact details, availability slots, experience, and mock booking. |
| **User profile** | Displays authenticated user information. |
| **Settings** | Language selection (Arabic/English). Notifications and theme are placeholders. |
| **Bilingual UI** | Full Arabic and English support with RTL/LTR layout switching. |
| **Responsive layout** | Mobile-first design with bottom navigation on small screens. |

### User Roles and Permissions

The app defines three session states. There are no server-side roles.

| Session state | Chat | History | Settings | Lawyers | Profile | Booking |
|---------------|------|---------|----------|---------|---------|---------|
| **Guest** (unauthenticated) | No | No | No | No | No | No |
| **Incognito** | Yes | Yes | Yes | No (nav disabled) | No | No |
| **Authenticated** | Yes | Yes | Yes | Yes | Yes | Yes (mock) |

- **Guest:** Lands on `/`. Must choose incognito, login, or signup to enter the app.
- **Incognito:** Chat, history, and settings only. Navbar shows "Exit incognito" instead of profile/logout.
- **Authenticated:** Full access. Navbar shows profile and logout. Lawyers link is active.

---

## 2. Technology Stack

### Frameworks

| Technology | Version | Role |
|------------|---------|------|
| **React** | 19.1.x | UI library |
| **Vite** | 7.1.x | Build tool and dev server |
| **React Router** | 7.8.x | Client-side routing |
| **TypeScript** | 5.9.x | Static typing |

### Libraries

| Library | Purpose |
|---------|---------|
| **Tailwind CSS** | Utility-first styling |
| **PostCSS + Autoprefixer** | CSS processing |

No external UI kit, state management library, or HTTP client is used.

### Tools

| Tool | Purpose |
|------|---------|
| **Vite** (`@vitejs/plugin-react`) | HMR, bundling, dev server on port 5173 |
| **TypeScript** (`tsc -b`) | Type checking before production build |
| **Git** | Version control |

---

## 3. Project Structure

```
GRProject/
├── index.html              # HTML shell; default lang="ar" dir="rtl"
├── package.json            # Dependencies and npm scripts
├── package-lock.json       # Locked dependency versions
├── vite.config.ts          # Vite configuration (port 5173)
├── tsconfig.json           # TypeScript compiler options
├── tailwind.config.ts      # Tailwind content paths and theme extensions
├── postcss.config.cjs      # PostCSS plugins
├── .gitignore              # Ignores node_modules, dist, .env
└── src/
    ├── main.tsx            # Application entry point
    ├── App.tsx             # Route definitions
    ├── styles.css          # Tailwind directives and base styles
    ├── vite-env.d.ts       # Vite client type reference
    ├── components/
    │   ├── nav/
    │   │   └── AppNavbar.tsx       # Sticky header + mobile bottom nav
    │   └── ui/
    │       ├── Badge.tsx           # Status/tag label
    │       ├── Button.tsx          # Primary action button
    │       ├── Card.tsx            # Content container
    │       ├── Divider.tsx         # Horizontal rule
    │       └── Input.tsx           # Text input field
    ├── context/
    │   ├── AuthContext.tsx         # Session and auth actions
    │   └── LanguageContext.tsx     # Language, direction, translations
    ├── i18n/
    │   ├── index.ts                # Translator factory and exports
    │   ├── types.ts                # Translation schema types
    │   └── locales/
    │       ├── ar.ts               # Arabic strings
    │       └── en.ts               # English strings
    ├── layouts/
    │   └── AppLayout.tsx           # Shell with navbar and outlet
    ├── lib/
    │   └── cn.ts                   # Conditional class name helper
    ├── mock/
    │   ├── chat.ts                 # Chat message types and seed data
    │   ├── lawyers.ts              # Lawyer records and localization
    │   └── user.ts                 # Mock authenticated user
    ├── pages/
    │   ├── LandingPage.tsx
    │   ├── LoginPage.tsx
    │   ├── SignupPage.tsx
    │   ├── ChatPage.tsx
    │   ├── ConversationHistoryPage.tsx
    │   ├── LawyersPage.tsx
    │   ├── LawyerProfilePage.tsx
    │   ├── ProfilePage.tsx
    │   └── SettingsPage.tsx
    └── routes/
        └── RequireMode.tsx         # Route guard by session mode
```

### Folder Responsibilities

| Folder | Responsibility |
|--------|----------------|
| `src/components/nav/` | Application chrome and navigation |
| `src/components/ui/` | Reusable presentational primitives |
| `src/context/` | React Context providers for global state |
| `src/i18n/` | Translation dictionaries, types, and lookup utilities |
| `src/layouts/` | Shared page wrappers |
| `src/lib/` | Small shared utilities |
| `src/mock/` | Static data and mock response helpers |
| `src/pages/` | Route-level screen components |
| `src/routes/` | Route protection logic |

### Root Files

| File | Responsibility |
|------|----------------|
| `index.html` | Root DOM mount point, initial `lang` and `dir` attributes |
| `vite.config.ts` | React plugin, dev server port 5173 with `strictPort` |
| `tailwind.config.ts` | Scans `./index.html` and `./src/**/*.{ts,tsx}`; defines `shadow-soft` |
| `tsconfig.json` | Strict mode, ES2022 target, React JSX, no emit |

---

## 4. Pages Documentation

### Landing Page (`/`)

**File:** `src/pages/LandingPage.tsx`

| Aspect | Detail |
|--------|--------|
| **Purpose** | Entry point. Presents three paths: incognito chat, login, or signup. |
| **Components** | `Button`, `Card` |
| **Navigation** | Incognito → `/app/chat`; Login → `/login`; Signup → `/signup` |
| **State** | `useAuth().startIncognito()` on incognito; no local state |

---

### Login Page (`/login`)

**File:** `src/pages/LoginPage.tsx`

| Aspect | Detail |
|--------|--------|
| **Purpose** | Simulated login form. Any valid submission authenticates the mock user. |
| **Components** | `Button`, `Card`, `Input` |
| **Navigation** | Back → `/`; Submit → `/app/chat`; Link → `/signup` |
| **State** | Local: `email`, `password` (pre-filled with demo values). On submit: `auth.login()` |

---

### Signup Page (`/signup`)

**File:** `src/pages/SignupPage.tsx`

| Aspect | Detail |
|--------|--------|
| **Purpose** | Simulated registration. Ignores input and uses `mockUser`. |
| **Components** | `Button`, `Card`, `Input` |
| **Navigation** | Back → `/`; Submit → `/app/chat`; Link → `/login` |
| **State** | Local: `name`, `email`, `password`. On submit: `auth.signup()` |

---

### Chat Page (`/app/chat`)

**File:** `src/pages/ChatPage.tsx`

| Aspect | Detail |
|--------|--------|
| **Purpose** | Legal query chat with mock AI replies. Supports file name attachment (UI only). |
| **Components** | `Card`, `Button`; internal `MessageBubble` |
| **Navigation** | Reached from landing, login, signup, or navbar |
| **State** | Local: `messages`, `draft`, `uploadName`. Resets seed messages on language change. Shows incognito warning via `auth.session.isIncognito` |

**Behavior:** Sending a message appends a user bubble and a system reply from `getMockReply()`. Timestamps use locale-aware formatting (`ar-SA` / `en-US`).

---

### Lawyers Page (`/app/lawyers`)

**File:** `src/pages/LawyersPage.tsx`

| Aspect | Detail |
|--------|--------|
| **Purpose** | Browse and filter lawyers. Authenticated users only. |
| **Components** | `Card`, `Input`, `Badge`; internal `Stars`, `LawyerCard` |
| **Navigation** | Card click → `/app/lawyers/:lawyerId` |
| **State** | Local: `query` (search), `type` (filter). Lawyers from `getLawyers(language)` |

---

### Lawyer Profile Page (`/app/lawyers/:lawyerId`)

**File:** `src/pages/LawyerProfilePage.tsx`

| Aspect | Detail |
|--------|--------|
| **Purpose** | Lawyer details, contact info, slot selection, mock booking. |
| **Components** | `Card`, `Button`, `Badge`, `Divider` |
| **Navigation** | Back → `/app/lawyers`; invalid ID shows not-found card |
| **State** | Local: `selectedSlot`, `booked`. Lawyer resolved from URL param |

---

### Settings Page (`/app/settings`)

**File:** `src/pages/SettingsPage.tsx`

| Aspect | Detail |
|--------|--------|
| **Purpose** | App preferences. Language switching is functional; notifications and theme are static. |
| **Components** | `Card`, `Divider`, `Badge` |
| **Navigation** | Via navbar |
| **State** | `useLanguage()` for `language` and `setLanguage` |

---

### Additional Pages (not in original scope, included for completeness)

#### Conversation History (`/app/history`)

**File:** `src/pages/ConversationHistoryPage.tsx`

Displays a static list of conversations from `translations.mock.history.conversations`. No click-through to individual threads.

#### Profile (`/app/profile`)

**File:** `src/pages/ProfilePage.tsx`

Shows authenticated user name, email, plan, and member year. Returns `null` if not authenticated (route guard prevents this in normal flow).

---

## 5. Components Documentation

### Navigation

#### `AppNavbar`

**File:** `src/components/nav/AppNavbar.tsx`

| Prop | Type | Description |
|------|------|-------------|
| *(none)* | — | Reads `useAuth()` and `useLanguage()` |

**Behavior:**
- Renders only when `isAuthenticated` or `isIncognito`.
- Desktop: horizontal nav with Chat, History, Lawyers (conditional), Settings.
- Mobile: fixed bottom tab bar (4 columns).
- Lawyers link is disabled (greyed) in incognito; tooltip explains login requirement.
- Authenticated: Profile and Logout buttons. Incognito: Exit incognito → `/`.
- Includes inline SVG icons: `IconChat`, `IconHistory`, `IconUsers`, `IconSettings`.

---

### UI Primitives

#### `Button`

**File:** `src/components/ui/Button.tsx`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `"primary" \| "secondary" \| "ghost" \| "danger"` | `"primary"` | Visual style |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Height and padding |
| `...props` | `ButtonHTMLAttributes` | — | Standard button attributes |

Disabled state reduces opacity and blocks pointer events.

#### `Card`

**File:** `src/components/ui/Card.tsx`

| Prop | Type | Description |
|------|------|-------------|
| `className` | `string` | Additional Tailwind classes |
| `...props` | `HTMLAttributes<HTMLDivElement>` | Standard div attributes |

White rounded container with soft shadow and ring border.

#### `Input`

**File:** `src/components/ui/Input.tsx`

| Prop | Type | Description |
|------|------|-------------|
| `className` | `string` | Additional classes |
| `...props` | `InputHTMLAttributes<HTMLInputElement>` | Standard input attributes |

Full-width, 44px height, rounded with focus ring.

#### `Badge`

**File:** `src/components/ui/Badge.tsx`

| Prop | Type | Description |
|------|------|-------------|
| `className` | `string` | Override default pill styling |
| `...props` | `HTMLAttributes<HTMLSpanElement>` | Standard span attributes |

Small rounded label for tags and status indicators.

#### `Divider`

**File:** `src/components/ui/Divider.tsx`

No props. Renders a 1px horizontal line (`bg-slate-200`).

---

### Page-Local Components

These are defined inside page files and are not exported for reuse.

| Component | Location | Purpose |
|-----------|----------|---------|
| `MessageBubble` | `ChatPage.tsx` | Renders user/system chat bubbles with timestamp |
| `Stars` | `LawyersPage.tsx` | 5-star rating display |
| `LawyerCard` | `LawyersPage.tsx` | Lawyer summary card with link to profile |

---

## 6. Routing Documentation

### Route Table

| Path | Component | Guard | Layout |
|------|-----------|-------|--------|
| `/` | `LandingPage` | None | None |
| `/login` | `LoginPage` | None | None |
| `/signup` | `SignupPage` | None | None |
| `/app` | — | None | Redirects to `/app/chat` |
| `/app/chat` | `ChatPage` | `incognitoOrAuthed` | `AppLayout` |
| `/app/history` | `ConversationHistoryPage` | `incognitoOrAuthed` | `AppLayout` |
| `/app/settings` | `SettingsPage` | `incognitoOrAuthed` | `AppLayout` |
| `/app/profile` | `ProfilePage` | `authed` | `AppLayout` |
| `/app/lawyers` | `LawyersPage` | `authed` | `AppLayout` |
| `/app/lawyers/:lawyerId` | `LawyerProfilePage` | `authed` | `AppLayout` |
| `*` | — | None | Redirects to `/` |

### Protected Routes

`RequireMode` (`src/routes/RequireMode.tsx`) enforces access:

| Mode | Condition | Redirect |
|------|-----------|----------|
| `incognitoOrAuthed` | `isAuthenticated \|\| isIncognito` | `/` with `state.from` |
| `authed` | `isAuthenticated` | `/` with `state.from` |

### Navigation Flow

```
                    ┌─────────────┐
                    │  Landing /  │
                    └──────┬──────┘
           ┌───────────────┼───────────────┐
           ▼               ▼               ▼
    ┌─────────────┐ ┌───────────┐ ┌────────────┐
    │  Incognito  │ │   Login   │ │   Signup   │
    └──────┬──────┘ └─────┬─────┘ └──────┬─────┘
           │              │               │
           └──────────────┼───────────────┘
                          ▼
                   ┌─────────────┐
                   │  /app/chat  │
                   └──────┬──────┘
                          │
         ┌────────────────┼────────────────┐
         ▼                ▼                ▼
  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
  │   History   │  │  Settings   │  │  Lawyers*   │
  └─────────────┘  └─────────────┘  └──────┬──────┘
                                           ▼
                                    ┌─────────────┐
                                    │   Profile*  │
                                    │ Lawyer Prof*│
                                    └─────────────┘

* Authenticated only
```

**Logout / Exit incognito:** Clears session and returns user to landing (logout via navbar; incognito exit navigates to `/`).

---

## 7. Context and State Management

### AuthContext

**File:** `src/context/AuthContext.tsx`

#### Session Type

```typescript
type Session =
  | { isAuthenticated: false; isIncognito: false; user: null }
  | { isAuthenticated: false; isIncognito: true; user: null }
  | { isAuthenticated: true; isIncognito: false; user: { id: string; name: string; email: string } };
```

#### API

| Method / Property | Description |
|-------------------|-------------|
| `session` | Current session object |
| `startIncognito()` | Sets incognito mode |
| `login(email, password)` | Sets authenticated session with `mockUser` (inputs ignored) |
| `signup(name, email, password)` | Same as login |
| `logout()` | Resets to guest state |

**Persistence:** Session is in-memory only. Refreshing the page returns to guest state.

---

### LanguageContext

**File:** `src/context/LanguageContext.tsx`

| Property / Method | Type | Description |
|-------------------|------|-------------|
| `language` | `"ar" \| "en"` | Active language |
| `setLanguage` | `(lang) => void` | Updates language and persists to localStorage |
| `dir` | `"rtl" \| "ltr"` | Derived from language |
| `t` | `(path, params?) => string` | Dot-path translator with interpolation |
| `translations` | `Translations` | Full dictionary for current language |

**Side effects:** Updates `document.documentElement.lang`, `dir`, and `document.title` on language change.

---

### localStorage Usage

| Key | Value | Written by | Read by |
|-----|-------|------------|---------|
| `app-language` | `"ar"` or `"en"` | `LanguageContext.setLanguage` | `LanguageContext` on init |

Auth session is not persisted. Try/catch wraps localStorage access for environments where it is unavailable.

---

### Component-Local State

| Page | State variables |
|------|-----------------|
| `LoginPage` | `email`, `password` |
| `SignupPage` | `name`, `email`, `password` |
| `ChatPage` | `messages`, `draft`, `uploadName` |
| `LawyersPage` | `query`, `type` |
| `LawyerProfilePage` | `selectedSlot`, `booked` |

---

## 8. Language System

### Translation Architecture

```
src/i18n/
├── types.ts          # Translations schema (compile-time contract)
├── index.ts          # getTranslations, createTranslator, interpolate
└── locales/
    ├── ar.ts         # Arabic dictionary
    └── en.ts         # English dictionary
```

1. Each locale file exports a `Translations` object matching `types.ts`.
2. `getTranslations(language)` returns the active dictionary.
3. `createTranslator(language)` returns `t("dot.path", { param: value })`.
4. `interpolate()` replaces `{key}` placeholders in strings.
5. Mock content (chat seeds, lawyer bios, history) lives inside locale files under `mock.*`.
6. Structural data (lawyer IDs, ratings, prices) lives in `src/mock/lawyers.ts` and merges with localized fields.

### RTL/LTR Implementation

| Mechanism | Implementation |
|-----------|----------------|
| Document direction | `document.documentElement.dir` set in `LanguageContext` effect |
| Default HTML | `index.html` starts with `lang="ar" dir="rtl"` |
| Logical properties | Tailwind logical classes: `ms-1`, `ps-5`, `start-0`, `end-0`, `text-start` |
| Back arrows | Login, signup, and lawyer profile flip arrow character based on `dir` |

Arabic (`ar`) → RTL. English (`en`) → LTR.

### Language Persistence

1. On load: read `localStorage.getItem("app-language")`.
2. Valid values: `"ar"` or `"en"`. Fallback: `DEFAULT_LANGUAGE` (`"ar"`).
3. On change: write to localStorage and update React state.

Language can be changed from **Settings → Language** radio group.

---

## 9. Mock Data

### `src/mock/user.ts`

```typescript
{
  id: "user_001",
  name: "Ava Johnson",
  email: "ava@example.com"
}
```

Used as the authenticated user regardless of login/signup form input.

---

### `src/mock/lawyers.ts`

**Exports:**

| Export | Description |
|--------|-------------|
| `ConsultationType` | `"Family" \| "Property" \| "Corporate" \| "Criminal" \| "Immigration"` |
| `Lawyer` | Full lawyer record type |
| `lawyerBase` (internal) | 5 lawyers with shared structural fields |
| `getLawyers(language)` | Merges base data with localized strings from i18n |
| `consultationTypeKeys` | Array of filter option keys |

**Lawyer IDs:** `l_001` through `l_005`

| ID | Name | Type | Price |
|----|------|------|-------|
| l_001 | Sophia Patel | Family | $120 |
| l_002 | Ethan Brooks | Property | $90 |
| l_003 | Nina Alvarez | Corporate | $180 |
| l_004 | Marcus Chen | Criminal | $150 |
| l_005 | Priya Nair | Immigration | $110 |

Localized fields (description, address, hours, slots, experience) come from `translations.mock.lawyers[id]`.

---

### `src/mock/chat.ts`

**Types:**

```typescript
type ChatMessage = {
  id: string;
  role: "user" | "system";
  text: string;
  createdAt: string;  // ISO 8601
};
```

**Functions:**

| Function | Returns |
|----------|---------|
| `getSeedMessages(language)` | 3 pre-loaded messages with fixed timestamps |
| `getMockReply(language)` | Canned system response after each user send |

---

### i18n Mock Sections

| Section | Path | Purpose |
|---------|------|---------|
| Consultation types | `mock.consultationTypes` | Display labels for filter badges |
| Chat seeds | `mock.chat.seedMessages` | Initial conversation |
| Chat reply | `mock.chat.mockReply` | Response template |
| History | `mock.history.conversations` | 3 static conversation entries |
| Lawyer copy | `mock.lawyers[l_id]` | Per-lawyer localized content |

---

## 10. Backend Integration Preparation

The following areas require backend integration before production use.

### Authentication

| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/auth/login` | POST | `{ email, password }` | `{ user: { id, name, email }, token }` |
| `/api/auth/signup` | POST | `{ name, email, password }` | `{ user: { id, name, email }, token }` |
| `/api/auth/logout` | POST | — | `{ success: true }` |
| `/api/auth/me` | GET | Bearer token | `{ user: { id, name, email, plan, memberSince } }` |
| `/api/auth/refresh` | POST | Refresh token | `{ token }` |

**Frontend changes:** Store JWT in httpOnly cookie or secure storage; hydrate `AuthContext` on app load; send credentials to API instead of setting `mockUser`.

---

### Chat

| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/conversations` | GET | — | `{ conversations: [{ id, title, updatedAt }] }` |
| `/api/conversations/:id/messages` | GET | — | `{ messages: ChatMessage[] }` |
| `/api/conversations/:id/messages` | POST | `{ text, attachmentId? }` | `{ message: ChatMessage, reply?: ChatMessage }` |
| `/api/conversations` | POST | `{ initialMessage? }` | `{ conversationId, messages }` |
| `/api/uploads` | POST | `multipart/form-data` | `{ fileId, fileName, url }` |

**Frontend changes:** Replace `getSeedMessages` and `getMockReply`; persist messages per conversation; wire file upload to storage service; add loading and error states.

---

### Lawyers

| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/lawyers` | GET | `?query=&type=&page=&limit=` | `{ lawyers: Lawyer[], total }` |
| `/api/lawyers/:id` | GET | — | `{ lawyer: Lawyer }` |

**Frontend changes:** Replace `getLawyers()` with API fetch; add pagination; handle empty and error states server-side.

---

### Bookings

| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/lawyers/:id/slots` | GET | `?date=` | `{ slots: [{ id, datetime, available }] }` |
| `/api/bookings` | POST | `{ lawyerId, slotId }` | `{ bookingId, status, slot }` |
| `/api/bookings` | GET | — | `{ bookings: [...] }` |

**Frontend changes:** Replace local `booked` state; validate slot availability; confirmation and payment flow if required.

---

### User Profile and Settings

| Endpoint | Method | Request | Response |
|----------|--------|---------|----------|
| `/api/users/me` | PATCH | `{ name?, email? }` | `{ user }` |
| `/api/users/me/preferences` | GET/PATCH | `{ language?, notifications?, theme? }` | `{ preferences }` |

**Frontend changes:** Load profile from API; make settings toggles functional.

---

### Areas Requiring Integration (Summary)

| Area | Current behavior | Backend needed |
|------|------------------|----------------|
| Login / Signup | Instant mock session | Credential validation, tokens |
| Session persistence | Lost on refresh | Token refresh, `/auth/me` |
| Chat messages | Local state, canned replies | LLM or rules engine, persistence |
| File upload | Filename display only | File storage, virus scan |
| Conversation history | Static i18n list | Database query by user |
| Lawyer list | In-memory mock | Search index, filters |
| Lawyer profile | Merged mock data | CMS or lawyer management API |
| Booking | Local `booked` flag | Calendar, payments, notifications |
| Profile | Hardcoded plan/year | User service |
| Notifications / theme | Static badges | Preference API |

---

## 11. Future Improvements

### Scalability

- Introduce a data-fetching layer (React Query or similar) with caching and invalidation.
- Paginate lawyer search and conversation history.
- Split locale files by feature domain to reduce bundle size; lazy-load non-default language.
- Move chat to WebSocket or SSE for streaming responses.
- Add code splitting per route with `React.lazy`.

### Performance

- Virtualize long chat message lists.
- Debounce lawyer search input.
- Optimize re-renders: memoize `LawyerCard`, extract `MessageBubble` to a separate file.
- Serve images via CDN when `profileImage` is populated.
- Run Lighthouse audits and address layout shift on mobile bottom nav.

### Security

- Never store tokens in localStorage; prefer httpOnly cookies.
- Validate and sanitize all user input server-side.
- Implement CSRF protection for cookie-based auth.
- Add rate limiting on chat and auth endpoints.
- Scan uploaded files; restrict MIME types and size.
- Enforce HTTPS and Content-Security-Policy headers.
- Replace simulated auth with proper password hashing, MFA option, and session revocation.
- Audit RTL/LTR UI for XSS vectors in user-generated chat content.

---

## 12. Installation and Running Guide

### Prerequisites

- **Node.js** 18 or later (20+ recommended for Vite 7)
- **npm** (bundled with Node.js)

### Project Setup

```bash
git clone <repository-url>
cd GRProject
npm install
```

### Dependencies

Production:

| Package | Version |
|---------|---------|
| react | ^19.1.1 |
| react-dom | ^19.1.1 |
| react-router-dom | ^7.8.2 |

Development:

| Package | Version |
|---------|---------|
| vite | ^7.1.3 |
| @vitejs/plugin-react | ^5.0.1 |
| typescript | ^5.9.2 |
| tailwindcss | ^3.4.17 |
| postcss | ^8.5.6 |
| autoprefixer | ^10.4.21 |
| @types/react | ^19.1.9 |
| @types/react-dom | ^19.1.6 |

### Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server at `http://localhost:5173` |
| `npm run build` | Type-check (`tsc -b`) and production build to `dist/` |
| `npm run preview` | Serve the production build locally |

### Build Output

- Production files are written to `dist/`.
- Deploy `dist/` to any static host (Netlify, Vercel, S3, nginx).

### Environment Variables

No `.env` file is required for the current prototype. When integrating a backend, typical variables:

```env
VITE_API_BASE_URL=https://api.example.com
```

Access in code via `import.meta.env.VITE_API_BASE_URL`.

---

## License

Not specified. Confirm licensing before distribution.
