# Technical Documentation

**Project:** Legal Consultation Platform  
**Package:** `legal-consultation-frontend`  
**Version:** 0.1.0  
**Document version:** 1.0

Companion to [SDD.md](./SDD.md) and [README.md](../README.md). This document focuses on implementation structure, diagrams, and component relationships.

---

## Table of Contents

1. [System Architecture](#1-system-architecture)
2. [Application Bootstrap](#2-application-bootstrap)
3. [Component Architecture](#3-component-architecture)
4. [Component Relationship Diagrams](#4-component-relationship-diagrams)
5. [Routing and Navigation](#5-routing-and-navigation)
6. [State Management](#6-state-management)
7. [Internationalization Pipeline](#7-internationalization-pipeline)
8. [Mock Data Pipeline](#8-mock-data-pipeline)
9. [Page Implementation Reference](#9-page-implementation-reference)
10. [Styling Architecture](#10-styling-architecture)
11. [Build and Runtime](#11-build-and-runtime)
12. [Integration Points](#12-integration-points)

---

## 1. System Architecture

### 1.1 Layered View

```mermaid
block-beta
    columns 1

    block:Presentation:2
        P1["Pages (10)"]
        P2["AppNavbar"]
        P3["UI Primitives (5)"]
    end

    block:Application:2
        A1["React Router"]
        A2["RequireMode Guards"]
        A3["AuthContext"]
        A4["LanguageContext"]
    end

    block:Domain:2
        D1["mock/user"]
        D2["mock/lawyers"]
        D3["mock/chat"]
        D4["i18n/locales"]
    end

    block:Infrastructure:2
        I1["Vite + TypeScript"]
        I2["Tailwind CSS"]
        I3["localStorage"]
        I4["DOM APIs"]
    end

    Presentation --> Application
    Application --> Domain
    Application --> Infrastructure
    Domain --> Infrastructure
```

### 1.2 Request-less Data Flow

Unlike a traditional web app, this SPA has no HTTP request cycle for business data. Data flows from static modules into React state at render or event time.

```mermaid
flowchart TD
    subgraph Sources
        S1["mock/user.ts"]
        S2["mock/lawyers.ts + i18n"]
        S3["i18n mock.chat / mock.history"]
    end

    subgraph Context
        C1["AuthContext"]
        C2["LanguageContext"]
    end

    subgraph Pages
        P1["ChatPage"]
        P2["LawyersPage"]
        P3["ConversationHistoryPage"]
        P4["ProfilePage"]
    end

    S1 -->|"login/signup"| C1
    S2 -->|"getLawyers(lang)"| P2
    S2 -->|"getLawyers(lang)"| LawyerProfile["LawyerProfilePage"]
    S3 -->|"getSeedMessages"| P1
    S3 -->|"translations.mock.history"| P3
    C2 -->|"t(), translations"| Pages
    C1 -->|"session.user"| P4
    C1 -->|"isIncognito"| P1
    C1 -->|"canAccessLawyers"| Navbar["AppNavbar"]
```

### 1.3 C4 Container Diagram (Current)

```mermaid
C4Container
    title Container Diagram — Current Prototype

    Person(user, "User", "Browser client")

    Container_Boundary(spa, "Single Page Application") {
        Container(router, "Router", "React Router", "URL → page mapping")
        Container(ctx, "Context Layer", "React Context", "Auth + language state")
        Container(pages, "Page Modules", "React", "Feature screens")
        Container(i18n, "i18n Module", "TypeScript", "Translations + translator")
        Container(mock, "Mock Module", "TypeScript", "Static domain data")
    }

    ContainerDb(ls, "localStorage", "Browser", "Language preference")

    Rel(user, router, "Navigates")
    Rel(router, pages, "Renders")
    Rel(pages, ctx, "Reads/writes session")
    Rel(pages, mock, "Loads data")
    Rel(pages, i18n, "Resolves strings")
    Rel(ctx, i18n, "Language selection")
    Rel(ctx, ls, "Persists language")
    Rel(mock, i18n, "Localized fields")
```

---

## 2. Application Bootstrap

### 2.1 Startup Sequence

```mermaid
sequenceDiagram
    participant Browser
    participant index as index.html
    participant main as main.tsx
    participant Lang as LanguageProvider
    participant Auth as AuthProvider
    participant App

    Browser->>index: Load HTML (lang=ar, dir=rtl)
    Browser->>main: Execute module
    main->>main: import styles.css
    main->>Lang: Mount LanguageProvider
    Lang->>Lang: loadStoredLanguage()
    Lang->>Lang: set document.lang, dir, title
    main->>Auth: Mount AuthProvider
    Auth->>Auth: session = guest
    main->>App: Render Routes
    App-->>Browser: Paint initial route
```

### 2.2 Entry Point Structure

```
main.tsx
├── BrowserRouter          # History API routing
│   └── LanguageProvider   # i18n + dir + localStorage
│       └── AuthProvider   # Session state
│           └── App        # Route table
```

**File:** `src/main.tsx`

```tsx
ReactDOM.createRoot(...).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>
);
```

### 2.3 HTML Shell

**File:** `index.html`

| Attribute | Initial value | Updated by |
|-----------|---------------|------------|
| `lang` | `ar` | `LanguageContext` effect |
| `dir` | `rtl` | `LanguageContext` effect |
| `title` | Arabic app title | `LanguageContext` effect |

---

## 3. Component Architecture

### 3.1 Component Taxonomy

```mermaid
mindmap
  root((Components))
    Layout
      AppLayout
    Navigation
      AppNavbar
      Inline SVG Icons
    Pages
      Public
        LandingPage
        LoginPage
        SignupPage
      Protected
        ChatPage
        ConversationHistoryPage
        SettingsPage
        ProfilePage
        LawyersPage
        LawyerProfilePage
    UI Primitives
      Button
      Card
      Input
      Badge
      Divider
    Route Infrastructure
      RequireMode
    Page Local
      MessageBubble
      LawyerCard
      Stars
```

### 3.2 UI Primitive Design

All UI primitives accept standard HTML attributes and merge classes via `cn()`.

```mermaid
classDiagram
    class Button {
        +variant: primary|secondary|ghost|danger
        +size: sm|md|lg
        +...ButtonHTMLAttributes
    }

    class Card {
        +className?: string
        +...HTMLAttributes
    }

    class Input {
        +className?: string
        +...InputHTMLAttributes
    }

    class Badge {
        +className?: string
        +...HTMLAttributes
    }

    class Divider {
        render horizontal rule
    }

    class cn {
        +cn(...values): string
    }

    Button --> cn
    Card --> cn
    Input --> cn
    Badge --> cn
```

#### Button Variants

| Variant | Use case |
|---------|----------|
| `primary` | Primary CTA (send, book, incognito) |
| `secondary` | Secondary actions (back, profile) |
| `ghost` | Low emphasis (logout) |
| `danger` | Destructive (reserved, unused) |

### 3.3 AppNavbar Structure

```mermaid
flowchart TB
    Navbar["AppNavbar"] --> Check{"isAuthenticated OR isIncognito?"}
    Check -->|No| Null["return null"]
    Check -->|Yes| Header["header sticky"]

    Header --> Brand["Link → /app/chat"]
    Header --> DesktopNav["nav sm:flex"]
    Header --> Actions["Profile / Logout OR Exit incognito"]
    Header --> MobileNav["fixed bottom nav sm:hidden"]

    DesktopNav --> ChatLink["/app/chat"]
    DesktopNav --> HistLink["/app/history"]
    DesktopNav --> LawLink{"isAuthenticated?"}
    DesktopNav --> SetLink["/app/settings"]

    LawLink -->|Yes| LawActive["NavLink /app/lawyers"]
    LawLink -->|No| LawDisabled["greyed + tooltip"]

    MobileNav --> MChat
    MobileNav --> MHist
    MobileNav --> MLaw
    MobileNav --> MSet
```

---

## 4. Component Relationship Diagrams

### 4.1 Full Component Dependency Graph

```mermaid
flowchart TB
    subgraph Entry
        main["main.tsx"]
        App["App.tsx"]
    end

    subgraph Context
        AC["AuthContext"]
        LC["LanguageContext"]
    end

    subgraph Routes
        RM["RequireMode"]
        AL["AppLayout"]
    end

    subgraph Nav
        AN["AppNavbar"]
    end

    subgraph PublicPages
        Land["LandingPage"]
        Log["LoginPage"]
        Sig["SignupPage"]
    end

    subgraph AppPages
        Chat["ChatPage"]
        Hist["ConversationHistoryPage"]
        Set["SettingsPage"]
        Prof["ProfilePage"]
        Laws["LawyersPage"]
        LawP["LawyerProfilePage"]
    end

    subgraph UI
        Btn["Button"]
        Crd["Card"]
        Inp["Input"]
        Bdg["Badge"]
        Div["Divider"]
    end

    subgraph Data
        MU["mock/user"]
        ML["mock/lawyers"]
        MC["mock/chat"]
        I18["i18n"]
    end

    main --> AC
    main --> LC
    main --> App

    App --> Land
    App --> Log
    App --> Sig
    App --> AL

    AL --> AN
    AL --> RM

    RM --> Chat
    RM --> Hist
    RM --> Set
    RM --> Prof
    RM --> Laws
    RM --> LawP

    RM --> AC
    AN --> AC
    AN --> LC
    AN --> Btn

    Land --> AC
    Land --> LC
    Land --> Btn
    Land --> Crd

    Log --> AC
    Log --> LC
    Log --> Btn
    Log --> Crd
    Log --> Inp

    Sig --> AC
    Sig --> LC
    Sig --> Btn
    Sig --> Crd
    Sig --> Inp

    Chat --> AC
    Chat --> LC
    Chat --> MC
    Chat --> Btn
    Chat --> Crd

    Hist --> LC
    Hist --> Crd
    Hist --> Bdg

    Set --> LC
    Set --> Crd
    Set --> Div
    Set --> Bdg

    Prof --> AC
    Prof --> LC
    Prof --> Crd
    Prof --> Div

    Laws --> LC
    Laws --> ML
    Laws --> Crd
    Laws --> Inp
    Laws --> Bdg

    LawP --> LC
    LawP --> ML
    LawP --> Crd
    LawP --> Btn
    LawP --> Bdg
    LawP --> Div

    AC --> MU
    LC --> I18
    ML --> I18
    MC --> I18
```

### 4.2 Context Consumer Map

Which modules call `useAuth()` and `useLanguage()`:

```mermaid
flowchart LR
    subgraph useAuth["useAuth() consumers"]
        A1["LandingPage"]
        A2["LoginPage"]
        A3["SignupPage"]
        A4["ChatPage"]
        A5["ProfilePage"]
        A6["AppNavbar"]
        A7["RequireMode"]
    end

    subgraph useLanguage["useLanguage() consumers"]
        L1["All pages"]
        L2["AppNavbar"]
    end

    AuthCtx["AuthContext"] --> useAuth
    LangCtx["LanguageContext"] --> useLanguage
```

### 4.3 Page → Component Matrix

| Page | Button | Card | Input | Badge | Divider | Router | Local components |
|------|:------:|:----:|:-----:|:-----:|:-------:|:------:|------------------|
| LandingPage | ✓ | ✓ | | | | navigate | — |
| LoginPage | ✓ | ✓ | ✓ | | | Link | — |
| SignupPage | ✓ | ✓ | ✓ | | | Link | — |
| ChatPage | ✓ | ✓ | | | | — | MessageBubble |
| ConversationHistoryPage | | ✓ | | ✓ | | — | — |
| SettingsPage | | ✓ | | ✓ | ✓ | — | — |
| ProfilePage | | ✓ | | | ✓ | — | — |
| LawyersPage | | ✓ | ✓ | ✓ | | Link | Stars, LawyerCard |
| LawyerProfilePage | ✓ | ✓ | | ✓ | ✓ | Link, useParams | — |

---

## 5. Routing and Navigation

### 5.1 Route Tree

```mermaid
flowchart TD
    Root["/"] --> Landing

    Login["/login"]
    Signup["/signup"]

    AppRoot["/app"] --> AppIndex["index → redirect /app/chat"]

    AppRoot --> ChatR["chat"]
    AppRoot --> HistR["history"]
    AppRoot --> SetR["settings"]
    AppRoot --> ProfR["profile"]
    AppRoot --> LawsR["lawyers"]
    AppRoot --> LawIdR["lawyers/:lawyerId"]

    Wild["*"] --> Root

    ChatR -.-> G1["incognitoOrAuthed"]
    HistR -.-> G1
    SetR -.-> G1
    ProfR -.-> G2["authed"]
    LawsR -.-> G2
    LawIdR -.-> G2
```

### 5.2 Guard Decision Flow

```mermaid
flowchart TD
    Start["RequireMode receives request"] --> Mode{"mode prop?"}

    Mode -->|authed| CheckAuth{"session.isAuthenticated?"}
    CheckAuth -->|No| Redirect["Navigate to /"]
    CheckAuth -->|Yes| Render["Render children"]

    Mode -->|incognitoOrAuthed| CheckBoth{"isAuthenticated OR isIncognito?"}
    CheckBoth -->|No| Redirect
    CheckBoth -->|Yes| Render

    Redirect --> State["state.from = location.pathname"]
```

### 5.3 Navigation State Machine (User Journeys)

```mermaid
stateDiagram-v2
    [*] --> Landing

    Landing --> IncognitoChat : incognito CTA
    Landing --> Login : login CTA
    Landing --> Signup : signup CTA

    Login --> AppChat : submit
    Signup --> AppChat : submit
    IncognitoChat --> AppChat : auto navigate

    state AppChat {
        [*] --> Chat
        Chat --> History
        Chat --> Settings
        History --> Chat
        Settings --> Chat
    }

    AppChat --> Lawyers : authed + nav
    Lawyers --> LawyerDetail : card click
    LawyerDetail --> Lawyers : back

    AppChat --> Profile : authed + nav button

    AppChat --> Landing : logout / exit incognito
    Login --> Landing : back link
    Signup --> Landing : back link
```

---

## 6. State Management

### 6.1 State Inventory

```mermaid
flowchart TB
    subgraph Global["Global State"]
        direction TB
        GS1["AuthContext.session"]
        GS2["LanguageContext.language"]
    end

    subgraph Persisted["Persisted"]
        PS1["localStorage: app-language"]
    end

    subgraph Local["Component Local State"]
        LS1["LoginPage: email, password"]
        LS2["SignupPage: name, email, password"]
        LS3["ChatPage: messages, draft, uploadName"]
        LS4["LawyersPage: query, type"]
        LS5["LawyerProfilePage: selectedSlot, booked"]
    end

    GS2 <--> PS1
```

### 6.2 Auth State Transitions (Detailed)

| From | Action | To | Side effects |
|------|--------|-----|--------------|
| Guest | `startIncognito()` | Incognito | None |
| Guest | `login()` / `signup()` | Authenticated | `user = mockUser` |
| Incognito | `login()` / `signup()` | Authenticated | Incognito cleared |
| Incognito | Navigate to `/` (exit) | Guest | Manual navigation only |
| Authenticated | `logout()` | Guest | Navbar hidden until re-entry |

### 6.3 ChatPage State Lifecycle

```mermaid
sequenceDiagram
    participant Mount as ChatPage mount
    participant Lang as language
    participant State as messages state
    participant Mock as getSeedMessages

    Mount->>Mock: getSeedMessages(initial language)
    Mock-->>State: Initialize messages

    Note over Lang,State: User changes language in Settings
    Lang->>Mock: getSeedMessages(new language)
    Mock-->>State: Replace messages (useEffect)

    Note over State: User sends message
    State->>State: Append user + system messages
    State->>State: Clear draft
```

**Important:** Changing language resets the chat thread to seed messages. Conversations are not preserved across language switches.

---

## 7. Internationalization Pipeline

### 7.1 Translation Resolution Flow

```mermaid
flowchart LR
    Call["t('lawyers.title')"] --> CreateT["createTranslator(lang)"]
    CreateT --> Resolve["Split path by '.'"]
    Resolve --> Walk["Walk Translations object"]
    Walk --> Found{"string?"}
    Found -->|Yes| Interp["interpolate(params)"]
    Found -->|No| Fallback["Return path as-is"]
    Interp --> Output["Rendered string"]
```

### 7.2 Locale Module Structure

```mermaid
flowchart TB
    Types["i18n/types.ts<br/>Translations interface"] --> AR["locales/ar.ts"]
    Types --> EN["locales/en.ts"]

    Index["i18n/index.ts"] --> AR
    Index --> EN

    Index --> GetT["getTranslations()"]
    Index --> CreateT["createTranslator()"]
    Index --> Interp["interpolate()"]

    LC["LanguageContext"] --> GetT
    LC --> CreateT
    Pages --> LC
```

### 7.3 RTL/LTR Application Points

| Location | Mechanism |
|----------|-----------|
| `document.documentElement.dir` | Set on language change |
| `index.html` | Default `dir="rtl"` |
| Tailwind logical props | `ms-`, `ps-`, `start-`, `end-`, `text-start` |
| Back navigation arrows | `dir === "rtl" ? "→" : "←"` in Login, Signup, LawyerProfile |
| Mobile bottom nav | `fixed bottom-0 start-0 end-0` |

### 7.4 Translation Key Namespaces

| Namespace | Keys (sample) | Used by |
|-----------|---------------|---------|
| `app` | `title` | Document title |
| `common` | `backToLanding`, `mock`, `off` | Multiple pages |
| `nav` | `chat`, `lawyers`, `logout` | AppNavbar |
| `landing` | `incognito.*`, `login.*` | LandingPage |
| `auth` | `login.*`, `signup.*` | Auth pages |
| `chat` | `title`, `send`, `incognitoNote` | ChatPage |
| `history` | `title`, `lastUpdated` | ConversationHistoryPage |
| `profile` | `title`, `plan` | ProfilePage |
| `lawyers` | `searchPlaceholder`, `perConsult` | LawyersPage |
| `lawyerProfile` | `bookConsultation`, `booked` | LawyerProfilePage |
| `settings` | `language.*` | SettingsPage |
| `mock` | `lawyers`, `chat`, `history` | Mock data resolution |

---

## 8. Mock Data Pipeline

### 8.1 Lawyer Data Merge

```mermaid
flowchart LR
    Base["lawyerBase[]<br/>id, name, rating, price,<br/>phone, types"] --> Merge["getLawyers(language)"]
    I18N["translations.mock.lawyers[id]<br/>description, address,<br/>slots, experience"] --> Merge
    Merge --> Output["Lawyer[]"]
    Output --> LawyersPage
    Output --> LawyerProfilePage
```

### 8.2 Chat Data Pipeline

```mermaid
flowchart TD
  subgraph Seed["Initial load"]
    SM["mock.chat.seedMessages"] --> GSM["getSeedMessages(lang)"]
    TS["Fixed ISO timestamps"] --> GSM
    GSM --> ChatState["ChatPage.messages"]
  end

  subgraph Send["On send"]
    UserMsg["User text"] --> Append
  GMR["getMockReply(lang)"] --> Append["Append to messages"]
    Append --> ChatState
  end
```

### 8.3 Mock Data Catalog

| File | Export | Records |
|------|--------|---------|
| `mock/user.ts` | `mockUser` | 1 user |
| `mock/lawyers.ts` | `getLawyers`, `consultationTypeKeys` | 5 lawyers |
| `mock/chat.ts` | `getSeedMessages`, `getMockReply` | 3 seed msgs + 1 reply template |
| `locales/*.ts` → `mock.history` | via `translations` | 3 conversations |
| `locales/*.ts` → `mock.lawyers` | per lawyer id | 5 localized profiles |

---

## 9. Page Implementation Reference

### 9.1 ChatPage — Internal Architecture

```mermaid
flowchart TB
    ChatPage --> Header["Title + incognito banner"]
    ChatPage --> MessageList["Scrollable message list"]
    ChatPage --> InputForm["Send form"]

    MessageList --> MB["MessageBubble × N"]
    MB --> Role{"role?"}
    Role -->|user| Right["justify-end, dark bubble"]
    Role -->|system| Left["justify-start, white bubble"]

    InputForm --> Textarea["draft state"]
    InputForm --> FileInput["uploadName state"]
    InputForm --> SendBtn["disabled if !draft.trim()"]

    SendBtn --> Handler["onSend"]
    Handler --> getMockReply
    Handler --> scrollToBottom
```

### 9.2 LawyersPage — Filter Pipeline

```mermaid
flowchart LR
    Input["query state"] --> Filter
    Select["type state"] --> Filter
    Lawyers["getLawyers(language)"] --> Filter

    Filter["useMemo filter"] --> Results{"filtered.length"}
    Results -->|0| Empty["No matches card"]
    Results -->|>0| Cards["LawyerCard × N"]
    Cards --> Link["/app/lawyers/:id"]
```

### 9.3 LawyerProfilePage — Booking Flow

```mermaid
sequenceDiagram
    participant User
    participant Page as LawyerProfilePage
    participant State

    User->>Page: Click time slot
    Page->>State: selectedSlot = slot, booked = false
    User->>Page: Click Book consultation
  Page->>State: booked = true
    Page-->>User: Show success banner (mock)
```

### 9.4 SettingsPage — Language Toggle

```mermaid
flowchart LR
    Radio["Radio input ar/en"] --> SetLang["setLanguage(code)"]
    SetLang --> State["LanguageContext state"]
    SetLang --> LS["localStorage.setItem"]
    SetLang --> DOM["document lang/dir/title"]
    State --> Pages["All t() consumers re-render"]
    State --> Chat["ChatPage resets messages"]
    State --> Lawyers["getLawyers re-runs"]
```

---

## 10. Styling Architecture

### 10.1 Styling Stack

```mermaid
flowchart BT
    Pages["Components"] --> TW["Tailwind utility classes"]
    TW --> Config["tailwind.config.ts"]
    TW --> Base["styles.css @tailwind"]
    Base --> PostCSS["postcss.config.cjs"]
    PostCSS --> Vite["Vite build"]
```

### 10.2 Design Tokens (de facto)

| Token | Value | Usage |
|-------|-------|-------|
| Page background | `bg-slate-50` | Layout, pages |
| Primary surface | `bg-white` | Cards, inputs |
| Primary action | `bg-slate-900` | Buttons, active nav |
| Text primary | `text-slate-900` | Headings |
| Text secondary | `text-slate-600` | Descriptions |
| Border | `ring-slate-200` | Inputs, cards |
| Shadow | `shadow-soft` | Cards, avatars |
| Radius | `rounded-xl` / `rounded-2xl` | UI elements |
| Max content width | `max-w-5xl` | Layout container |

### 10.3 Responsive Breakpoints

| Breakpoint | Behavior |
|------------|----------|
| Default (mobile) | Single column, bottom nav, stacked forms |
| `sm:` (640px+) | Multi-column grids, top nav, hidden bottom nav |

### 10.4 Class Name Utility

**File:** `src/lib/cn.ts`

```typescript
export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}
```

Used for conditional styling in `Button`, `Card`, `AppNavbar`, `ChatPage`, `SettingsPage`, and `LawyersPage`.

---

## 11. Build and Runtime

### 11.1 Build Pipeline Detail

```mermaid
flowchart TD
    Dev["npm run dev"] --> ViteDev["Vite dev server :5173"]
    Build["npm run build"] --> TSC["tsc -b typecheck"]
    TSC --> ViteBuild["vite build"]
    ViteBuild --> Dist["dist/"]
    Preview["npm run preview"] --> Serve["Serve dist/"]
```

### 11.2 TypeScript Configuration

| Option | Value | Effect |
|--------|-------|--------|
| `strict` | `true` | Full strict checks |
| `jsx` | `react-jsx` | Automatic JSX runtime |
| `moduleResolution` | `Bundler` | Vite-compatible imports |
| `noEmit` | `true` | Typecheck only; Vite emits JS |

### 11.3 Bundle Composition (Logical)

```mermaid
pie title Approximate module groups
    "Pages" : 35
    "i18n locales" : 25
    "React + Router" : 20
    "Components + Context" : 12
    "Mock data" : 8
```

*Exact sizes vary by build. Run `npm run build` and inspect `dist/assets` for production numbers.*

### 11.4 Browser Requirements

| Requirement | Reason |
|-------------|--------|
| ES2022 support | Build target |
| `localStorage` | Language persistence (graceful fallback) |
| CSS `backdrop-filter` | Navbar blur (degrades safely) |
| `dvh` units | Chat height on mobile |

---

## 12. Integration Points

### 12.1 Backend Integration Map

```mermaid
flowchart TB
    subgraph FrontendModules["Frontend modules to replace/extend"]
        M1["AuthContext"]
        M2["ChatPage state"]
        M3["getLawyers()"]
        M4["ConversationHistoryPage"]
        M5["LawyerProfilePage booking"]
        M6["ProfilePage"]
        M7["SettingsPage prefs"]
    end

    subgraph APIs["Planned APIs"]
        A1["POST /auth/*"]
        A2["GET/POST /conversations/*"]
        A3["GET /lawyers"]
        A4["POST /bookings"]
        A5["GET/PATCH /users/me"]
    end

    M1 --> A1
    M2 --> A2
    M3 --> A3
    M4 --> A2
    M5 --> A4
    M6 --> A5
    M7 --> A5
```

### 12.2 Suggested Client Layer (Future)

```mermaid
flowchart TB
    Pages --> Hooks["Custom hooks"]
    Hooks --> API["api/client.ts"]
    API --> Interceptors["Auth header / refresh"]
    Interceptors --> Fetch["fetch / axios"]

    Hooks --> Query["TanStack Query cache"]
    Query --> Pages
```

| Hook (proposed) | Replaces |
|-----------------|----------|
| `useSession()` | Direct `AuthContext` + API hydration |
| `useConversations()` | Static `mock.history` |
| `useChat(conversationId)` | Local `ChatPage` message array |
| `useLawyers(filters)` | `getLawyers()` |
| `useBooking()` | Local `booked` state |

### 12.3 File Change Checklist for API Integration

| Step | Files affected |
|------|----------------|
| Add HTTP client | `src/api/client.ts` (new) |
| Auth API | `AuthContext.tsx`, `LoginPage`, `SignupPage` |
| Chat API | `ChatPage.tsx`, `mock/chat.ts` (deprecate) |
| Lawyers API | `mock/lawyers.ts` (deprecate), `LawyersPage`, `LawyerProfilePage` |
| History API | `ConversationHistoryPage.tsx` |
| Env config | `.env`, `vite-env.d.ts` |
| Error UI | New `components/ui/Alert.tsx` or similar |

---

## Appendix A — Complete File Index

| Path | Lines (approx.) | Role |
|------|-----------------|------|
| `src/main.tsx` | 20 | Bootstrap |
| `src/App.tsx` | 35 | Routes |
| `src/context/AuthContext.tsx` | 40 | Session |
| `src/context/LanguageContext.tsx` | 70 | i18n state |
| `src/routes/RequireMode.tsx` | 26 | Guards |
| `src/layouts/AppLayout.tsx` | 12 | Shell |
| `src/components/nav/AppNavbar.tsx` | 150 | Navigation |
| `src/components/ui/*.tsx` | 5–40 each | Primitives |
| `src/pages/*.tsx` | 30–155 each | Screens |
| `src/mock/*.ts` | 6–92 | Domain data |
| `src/i18n/*` | 235+ per locale | Strings |
| `src/lib/cn.ts` | 4 | Utility |

## Appendix B — Related Documents

| Document | Purpose |
|----------|---------|
| [README.md](../README.md) | Overview, setup, feature reference |
| [SDD.md](./SDD.md) | Formal design decisions and architecture |
| [TECHNICAL.md](./TECHNICAL.md) | This document |

---

*Document version 1.0 — aligned with `legal-consultation-frontend` v0.1.0*
