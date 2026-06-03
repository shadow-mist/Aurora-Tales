# Aurora Tales — Project Documentation

---

## Cover Page

**Project Title:** Aurora Tales — AI-Powered Story Generation Web Application

**Submitted By:** [YOUR NAME]
**Roll No.:** [ROLL NUMBER]
**Class / Division:** [CLASS]
**Academic Year:** 2025–2026

**Under the Guidance of:** [GUIDE NAME]

**Institution:** [COLLEGE NAME]
**Department:** [DEPARTMENT NAME]

---

---

## Index

| Sr. No. | Title | Page No. |
|---------|-------|----------|
| 1 | Company / Developer Profile | 3 |
| 2 | Proposed System | 4 |
| 3 | Feasibility Study | 5 |
| 4 | Need for the System | 8 |
| 5 | Operating Environment | 9 |
| 6 | Technologies Used | 10 |
| 7 | Objectives of System | 14 |
| 8 | Schedule of Work | 15 |
| 9 | UML Diagrams | 16 |
| 9.1 | Use Case Diagram | 16 |
| 9.2 | ER Diagram | 17 |
| 9.3 | Class Diagram | 18 |
| 9.4 | Sequence Diagram | 19 |
| 9.5 | Deployment Diagram | 20 |
| 9.6 | Activity Diagram | 21 |
| 10 | Screen Layouts | 22 |
| 11 | User Manual | 28 |
| 12 | Future Enhancements and References | 30 |

---

## 1. Developer Profile

**Aurora Tales** is an independent web application project developed as a college project to explore the integration of generative AI with modern full-stack web development.

The application was designed and developed entirely by:

**Developer:**
[YOUR NAME]
[YOUR COLLEGE NAME]
[YOUR DEPARTMENT]
[YOUR EMAIL]

**Project Guide:**
[GUIDE NAME]
[DESIGNATION]
[INSTITUTION NAME]

---

## 2. Proposed System

The aim of the proposed system is to provide users with an intelligent, interactive platform to generate, save, and share original short stories using the power of Large Language Model (LLM) AI.

- The system accepts user-defined keywords, genre, story length, and mood parameters as input.
- These inputs are processed and a detailed prompt is constructed and sent to the Google Gemini 2.5 Flash model via its API.
- The AI generates a structured story response containing a title and a full story body formatted in Markdown.
- Users can regenerate, copy, save, and share stories.
- Saved stories are stored in a PostgreSQL database via Supabase and can be retrieved from a personal library.
- Saved stories can be shared publicly via a unique URL.
- User authentication is handled via Google OAuth through Supabase Auth.

---

## 3. Feasibility Study

Feasibility studies aim to objectively and rationally uncover the strengths and weaknesses of a proposed system. The two primary criteria to judge feasibility are cost required and value to be attained. The assessment of this feasibility study is based on the following factors:

1. Technical Feasibility
2. Economic Feasibility
3. Operational Feasibility

### Technical Feasibility

The system was assessed for technical feasibility in terms of the software, hardware, and expertise required.

**Development Side:**
- The project uses Next.js 15 (App Router), a well-documented and widely supported framework with a large community.
- Google Gemini AI API is accessible via a free-tier API key for development, making it immediately available without hardware investment.
- Supabase provides a hosted PostgreSQL database and OAuth authentication, eliminating the need to manage backend infrastructure.
- All tools used are free and open-source with no licensing cost.
- Development requires only a standard laptop with Node.js installed and a modern web browser.

**Client Side:**
- Only a modern web browser is required (Google Chrome, Firefox, Edge, Safari).
- No software installation is required on the client machine.

**Conclusion:** The system is technically feasible. All required tools and APIs are available, well-documented, and accessible without specialized hardware.

### Economic Feasibility

- The development tools (Next.js, React, Tailwind CSS, Drizzle ORM) are entirely free and open-source.
- Supabase provides a free tier that supports up to 500MB of database storage and 50,000 monthly active users — sufficient for a college project.
- Google Gemini API provides a free usage tier adequate for development and demonstration purposes.
- The only potential cost is hosting (e.g. Vercel free tier for deployment), which is available at no charge for student projects.
- No additional hardware investment is required beyond a standard development machine.

**Conclusion:** The system is economically feasible. The total development cost is effectively zero for a college project scale.

### Operational Feasibility

- The system is designed with a clean, intuitive user interface requiring no prior training.
- The end-to-end flow — entering keywords, selecting a genre, and generating a story — takes under 30 seconds.
- Authentication is handled via Google Sign-In, a mechanism familiar to virtually all users.
- The system reduces the creative barrier for users who wish to write stories but lack time or inspiration, providing immediate value.
- The system runs entirely in the browser on the client side (story generation) and serverless API routes on the backend, requiring no manual maintenance.

**Conclusion:** The system is operationally feasible. It is user-friendly, requires no training, and delivers clear and immediate value.

---

## 4. Need for the System

Creative writing is a skill that many people wish to explore but find difficult to begin due to lack of inspiration, time, or writing experience. Existing tools either require significant effort from the user or produce generic, low-quality output.

**Aurora Tales** addresses this gap by:

- Providing a guided input system (keywords, genre, mood) that gives users creative control without requiring them to write from scratch.
- Leveraging state-of-the-art AI (Google Gemini 2.5 Flash) to produce high-quality, contextually relevant stories tailored to user inputs.
- Allowing users to refine results through regeneration, mood sliders, and length control.
- Providing persistent storage so users can build a personal library of their generated stories.
- Enabling story sharing via public links, allowing users to share their creations with others without requiring them to sign in.

The system is particularly useful for:
- Students looking for creative writing inspiration
- Writers seeking story starters or plot ideas
- Hobbyists who enjoy reading short fiction
- Anyone who wants to explore AI-assisted creativity

---

## 5. Operating Environment

### Minimum Hardware Requirements (Development)
- Processor: Intel Core i3 or equivalent (2.0 GHz+)
- RAM: 4 GB minimum, 8 GB recommended
- Storage: 2 GB free disk space
- Internet connection required (for API calls to Gemini and Supabase)

### On Developer's End

| Component | Technology |
|-----------|-----------|
| Editor / IDE | Visual Studio Code |
| Runtime | Node.js v22+ |
| Package Manager | npm |
| Framework | Next.js 15.1.3 (App Router) |
| UI Styling | Tailwind CSS 3.4 |
| ORM | Drizzle ORM 0.38.3 |
| Database | PostgreSQL via Supabase |
| AI API | Google Gemini API (gemini-2.5-flash) |
| Authentication | Supabase Auth (Google OAuth) |
| Version Control | Git / GitHub |

### On Client's End

- Web Browser: Google Chrome, Mozilla Firefox, Microsoft Edge, or Safari (modern versions)
- Internet connection required
- No additional software installation needed

---

## 6. Technologies Used

### 1. Next.js 15 (Frontend + Backend Framework)

Next.js is a React-based full-stack web framework developed by Vercel. It supports both server-side rendering (SSR) and client-side rendering (CSR) within the same application using the App Router architecture introduced in version 13.

Key features used in Aurora Tales:
- **App Router** — file-based routing with layouts, pages, and API routes co-located under the `src/app/` directory.
- **Server Components** — story reader pages (`/library/[id]`, `/story/[id]`) are server-rendered, fetching data directly from the database without client-side JavaScript overhead.
- **Route Handlers** — the `/api/stories` endpoint handles saving and retrieving stories server-side.
- **next/font** — Google Fonts (Inter + Playfair Display) are loaded with zero layout shift using the built-in font optimization system.
- **next/image** — optimized image rendering for the project logo.

### 2. React 19

React is the industry-standard JavaScript library for building user interfaces. Aurora Tales uses React 19, the latest major version, with functional components and hooks throughout.

Key hooks used:
- `useState` — manages form state (keywords, genre, length, mood sliders)
- `useEffect` — triggers story generation on page load
- `useRef` — prevents duplicate API calls via a `hasGenerated` guard
- `useContext` — shares prompt parameters across pages via `PromptContext` and `OAuthContext`

### 3. Google Gemini AI API

Google Gemini is a family of multimodal large language models developed by Google DeepMind. Aurora Tales uses the **gemini-2.5-flash** model for story generation.

Integration details:
- The `@google/generative-ai` SDK (v0.21) is used to interface with the Gemini API.
- The model is prompted with a structured natural language prompt that includes keywords, genre, mood description, and word count target.
- The model is instructed to return a valid JSON object with `title` (plain string) and `story` (Markdown-formatted body).
- The story field uses `##` headings for scene breaks, `**bold**` for emphasis, and paragraph breaks for readability.
- The response is parsed, sanitized (markdown code fences stripped), and rendered using a custom Markdown renderer.

### 4. Supabase

Supabase is an open-source Firebase alternative that provides a hosted PostgreSQL database, authentication, and real-time subscriptions.

Usage in Aurora Tales:
- **Supabase Auth** — Google OAuth sign-in is implemented using `@supabase/supabase-js`. The authenticated user's UUID is stored as `userId` alongside saved stories.
- **PostgreSQL Database** — The stories are stored in a `stories_table` accessed via Drizzle ORM using the Supabase connection string (transaction pooler mode on port 6543).

### 5. Drizzle ORM

Drizzle is a TypeScript-first ORM for SQL databases. It provides type-safe query building without the overhead of a traditional ORM.

Schema defined in `src/db/schema.ts`:
- `usersTable` — basic user records
- `storiesTable` — stores generated stories with fields: `id` (UUID), `userId`, `title`, `story`, `genre`, `keywords` (text array), `length` (enum), `createdAt`
- `storyLengthEnum` — PostgreSQL enum type for `short`, `medium`, `long`

Migrations are managed via `drizzle-kit generate` and `drizzle-kit migrate`.

### 6. Tailwind CSS

Tailwind CSS is a utility-first CSS framework. Aurora Tales uses a custom warm/editorial dark theme with:
- Background: `hsl(24 9% 10%)` — warm dark stone tone
- Primary accent: `hsl(38 90% 52%)` — amber/gold
- Typography: Inter (sans-serif UI) + Playfair Display (serif story content)
- All CSS custom properties are defined as HSL variables in `globals.css` and mapped to Tailwind's color system.

### 7. shadcn/ui

shadcn/ui is a collection of accessible, composable UI components built on Radix UI primitives. Components used:
- `Button`, `Input`, `Textarea`, `Progress` — form controls
- `Card`, `Badge` — library grid and story metadata display

---

## 7. Objectives of System

The objectives of Aurora Tales are as follows:

- To provide users with an intuitive interface for generating original short stories using AI by specifying keywords, genre, length, and mood parameters.
- To allow users to create accounts via Google Sign-In and maintain a personal library of saved stories.
- To enable story regeneration with the same inputs, giving users multiple creative options without re-entering data.
- To provide a story length control (Short ~500w / Medium ~1000w / Long ~2000w) so users can choose the depth of content.
- To provide mood and tone sliders (Darkness and Seriousness) that influence the narrative style of the generated story.
- To allow users to share generated stories publicly via a unique shareable URL accessible without login.
- To render generated stories with proper typographic formatting using Markdown (scene headings, emphasis, paragraph structure).
- To display reading time estimates on all story views to set reader expectations.
- To allow users to copy stories as plain text to the clipboard.

---

## 8. Schedule of Work

| Sr. No. | Month | Activity |
|---------|-------|----------|
| 1 | October | Project ideation and topic selection |
| 2 | November (Week 1) | Synopsis submission |
| 3 | November (Week 2) | Requirements analysis and UML diagrams |
| 4 | November (Week 3–4) | Technology setup, project scaffolding |
| 5 | December (Week 1) | Database schema design and Supabase setup |
| 6 | December (Week 2) | Google OAuth integration |
| 7 | December (Week 3) | Gemini API integration, basic story generation |
| 8 | December (Week 4) | Generate form UI implementation |
| 9 | January (Week 1) | Story output page, loading screen |
| 10 | January (Week 2) | Save, Share, Regenerate features |
| 11 | January (Week 3) | Library page and story reader pages |
| 12 | January (Week 4) | UI remodel, warm editorial theme |
| 13 | February (Week 1) | Mood sliders, story length control, custom genre |
| 14 | February (Week 2) | Bug fixes, testing, reading time feature |
| 15 | February (Week 3) | Documentation preparation |
| 16 | February (Week 4) | Final demo and project report submission |

---

## 9. UML Diagrams

### 9.1 Use Case Diagram

**Actors:** Guest User, Registered User, AI System (Gemini)

**Use Cases:**

```
+------------------------------------------+
|              Aurora Tales System          |
|                                          |
|  [Guest User] ──► Generate Story         |
|  [Guest User] ──► View Public Story      |
|  [Guest User] ──► Sign In (Google OAuth) |
|                                          |
|  [Registered User] ──► Generate Story    |
|  [Registered User] ──► Save Story        |
|  [Registered User] ──► View Library      |
|  [Registered User] ──► Share Story       |
|  [Registered User] ──► Regenerate Story  |
|  [Registered User] ──► Copy Story        |
|  [Registered User] ──► Sign Out          |
|                                          |
|  [AI System] ──► Process Prompt          |
|  [AI System] ──► Return Story JSON       |
+------------------------------------------+
```

### 9.2 ER Diagram

**Entities and Attributes:**

```
USERS_TABLE
  - id (PK, serial)
  - name (text)
  - age (integer)
  - email (text, unique)

STORIES_TABLE
  - id (PK, uuid, default random)
  - userId (text, FK → Supabase Auth user.id)
  - title (text)
  - story (text)
  - genre (text)
  - keywords (text[])
  - length (enum: short | medium | long)
  - createdAt (timestamp)

Relationship:
  One USER (Supabase Auth) → Many STORIES (1:N)
```

### 9.3 Class Diagram

```
PromptContextProvider
  - keywords: string[]
  - genre: string | null
  - additionalInfo: string | null
  - length: "short" | "medium" | "long"
  - darkness: number
  - seriousness: number
  + setKeywords()
  + setGenre()
  + setLength()
  + setDarkness()
  + setSeriousness()

OAuthProvider
  - user: User | null
  - isLoading: boolean
  + OAuthLogin(): void
  + OAuthSignOut(): void
  + checkAuthUser(): void

GeminiService
  + generateContent(prompt: string): Promise<string>

StoriesAPIRoute
  + POST(body: StoryPayload): { id: string }
  + GET(userId: string): Story[]

StoryCard
  - id: string
  - title: string
  - genre: string
  - keywords: string[]
  - length: StoryLength
  - createdAt: string

StoryContent
  - content: string
  + parseInline(text): ReactNode[]
  + render(): JSX.Element
```

### 9.4 Sequence Diagram

**Story Generation Flow:**

```
User        GeneratePage    Context     OutputPage    GeminiAPI    Database
 |               |             |             |             |           |
 |──fill form──►|             |             |             |           |
 |──click Gen──►|             |             |             |           |
 |              |──set vals──►|             |             |           |
 |              |──redirect──────────────►  |             |           |
 |              |             |             |──buildPrompt|           |
 |              |             |             |──POST──────►|           |
 |              |             |             |◄──JSON──────|           |
 |              |             |             |──setResponse|           |
 |◄─────────────────────────────render story|             |           |
 |──click Save──────────────────────────── ►|             |           |
 |              |             |             |──POST /api/stories────►|
 |              |             |             |◄──{ id }──────────────|
 |◄──"Saved ✓"──────────────────────────── |             |           |
```

**Story Share Flow:**

```
User        OutputPage       Clipboard    AnyUser    PublicPage   Database
 |               |               |           |            |           |
 |──click Share─►|               |           |            |           |
 |               |──writeText───►|           |            |           |
 |◄──"Copied!"───|               |           |            |           |
 |──sends URL────────────────────────────────►           |           |
 |               |               |           |──GET /story/[id]──────►|
 |               |               |           |◄──story data──────────|
 |               |               |           |◄──render story        |
```

### 9.5 Deployment Diagram

```
+─────────────────────────────────────────────────────────────────+
│                        CLIENT BROWSER                           │
│  - React 19 SPA (Next.js client components)                    │
│  - Gemini API called directly from browser (NEXT_PUBLIC_ key)  │
+──────────────────────────┬──────────────────────────────────────+
                           │ HTTPS
+──────────────────────────▼──────────────────────────────────────+
│                    VERCEL (Next.js Server)                       │
│  - Server Components (library/[id], story/[id])                │
│  - API Routes (/api/stories GET, POST)                          │
│  - Static assets, fonts, optimized images                      │
+──────────────┬────────────────────────────────────┬─────────────+
               │ Supabase JS SDK                    │ postgres-js
+──────────────▼──────────────+   +─────────────────▼─────────────+
│    SUPABASE AUTH             │   │   SUPABASE POSTGRESQL DB       │
│  - Google OAuth provider     │   │   - stories_table              │
│  - Session management        │   │   - users_table                │
│  - JWT tokens                │   │   (Transaction Pooler :6543)   │
+─────────────────────────────+   +────────────────────────────────+
```

### 9.6 Activity Diagram

**Story Generation Activity:**

```
START
  │
  ▼
User fills form (keywords, genre, length, mood)
  │
  ▼
Validate inputs (≥3 keywords, genre selected?)
  │
  ├──NO──► Show error message ──► Back to form
  │
  ▼ YES
Redirect to /generate/output
  │
  ▼
Build Gemini prompt from context values
  │
  ▼
Call Gemini API
  │
  ├──API Error──► Show error state
  │
  ▼ Success
Parse JSON response { title, story }
  │
  ▼
Render story with Markdown formatting
  │
  ▼
User chooses action:
  ├──Regenerate──► Reset state ──► Back to "Build Gemini prompt"
  ├──Copy──────► Write plain text to clipboard
  ├──Save─────► Is user logged in?
  │               ├──NO──► Show "Sign in to save"
  │               └──YES──► POST /api/stories ──► Show "Saved ✓"
  │                                               │
  │                                               └──Share──► Copy URL
  └──(done)
END
```

---

## 10. Screen Layouts

### Home Page
The home page displays the Aurora Tales brand name in a large serif font with a warm editorial dark background. A subtitle describes the app's purpose. If the user is signed in, their first name is shown as a welcome message. A prominent "Begin Writing" button navigates to the generate form.

**Elements:**
- Overline label: "AI Story Generation"
- H1: "Aurora Tales" (Playfair Display, 7xl)
- Subtitle paragraph
- Welcome message (conditional, shown when signed in)
- "Begin Writing" CTA button (amber)

---

### Navigation Bar
Sticky top navigation with backdrop blur. Contains:
- Aurora Tales logo (left)
- "Generate" link
- "Library" link
- Auth button (Sign In with Google / user first name + Sign Out)

---

### Generate Form Page
A single-column form with the following sections:

**Keywords** — Text input with Add button. Keywords appear as removable chips below the input. Counter shows "X / min 3".

**Genre** — 25 preset genre pills (text only, no emojis). Below the preset list, a custom genre input allows users to type any genre and add it. The active custom genre is shown as a removable amber chip.

**Length** — 3-column button grid: Short (~500w), Medium (~1000w), Long (~2000w). Selected state highlighted in amber.

**Mood & Tone** — Two sliders:
- Darkness: Light ←——→ Dark (label updates live)
- Tone: Playful ←——→ Serious (label updates live)

**Notes** — Optional textarea for extra instructions.

**Generate Story** — Full-width button, disabled until 3 keywords and a genre are selected. Shows a live hint ("2 more keywords needed").

---

### Loading Screen
Centered on the page with:
- Pulsing ✦ icon with a soft amber ping animation
- Cycling phrase (changes every 2.2 seconds): "Weaving your narrative…", "Breathing life into characters…", "Painting the scene…", etc. (10 total)
- Thin amber progress bar
- Percentage counter

---

### Story Output Page
After generation completes:

**Header section** (above a horizontal divider):
- Genre badge (amber)
- Length badge (outlined)
- Reading time badge (e.g. "5 min read")
- Story title in large serif font
- Keywords listed with · separators

**Story body** — Full Markdown-rendered story with:
- `##` scene headings in serif
- `**bold**` text for key moments
- Paragraph spacing for readability

**Actions row** (below a horizontal divider):
- ↺ Regenerate button
- Copy Story button
- Save Story button (amber, visible when signed in; becomes "Saved ✓" after saving)
- Share Link button (appears after story is saved; copies URL to clipboard)
- "Sign in to save stories" hint (when not logged in)

---

### Library Page
Grid layout (`1 col / 2 col / 3 col` responsive) of saved story cards.

**Empty state:** Centered message with "No stories yet" and a link to start writing.

**Not signed in state:** Centered message with Sign In button.

**Story Card:**
- Genre badge (amber) + Length badge (outlined)
- Story title in serif font (2-line clamp)
- Keywords (1-line clamp, muted)
- Date and reading time estimate
- "Read →" link

---

### Story Reader Page (Library /library/[id] and Public /story/[id])
Same editorial layout as the output page but server-rendered:
- Genre + length badges
- Title in large serif
- Keywords and date + reading time
- Full Markdown story body
- Back to Library link (on library view)
- "Create a Story →" CTA (on public share view only)

---

## 11. User Manual

**Q. How do I generate a story?**
A. Navigate to the Generate page from the top navigation. Add at least 3 keywords by typing in the keywords field and pressing Enter or clicking Add. Select a genre from the preset list (or type a custom genre). Optionally choose a story length and adjust the mood sliders. Click "Generate Story". The story will appear after a few seconds.

**Q. Can I use a genre that is not in the list?**
A. Yes. Below the preset genre pills there is a text input labelled "Or type a custom genre…". Type your genre and press Enter or click the + button to set it as the active genre.

**Q. Why is the Generate Story button disabled?**
A. The button requires at least 3 keywords and a selected genre before it activates. A hint below the button tells you exactly what is still needed (e.g. "2 more keywords needed").

**Q. How do I regenerate a story with the same inputs?**
A. On the story output page, click the "↺ Regenerate" button. The page will reset and generate a new story using the same keywords, genre, length and mood settings.

**Q. How do I save a story?**
A. You must be signed in with your Google account. After a story is generated, click "Save Story". The button will show "Saved ✓" once the story is stored in your library.

**Q. How do I share a story?**
A. First save the story (Save Story button). Once saved, a "Share Link" button appears. Click it to copy a public URL to your clipboard. Anyone with that link can read the story without needing to sign in.

**Q. Where can I find my saved stories?**
A. Click "Library" in the navigation bar. All your saved stories are displayed in a grid. Click "Read →" on any card to open the full story.

**Q. Can I delete a story from my library?**
A. Story deletion is not available in the current version. It is planned as a future enhancement.

**Q. How do I copy the story text?**
A. Click "Copy Story" on the output page. The story is copied to your clipboard as plain text (markdown symbols removed), ready to paste anywhere.

**Q. What do the mood sliders do?**
A. The Darkness slider controls whether the story's tone is light and uplifting or dark and heavy. The Tone slider controls whether the writing style is playful and humorous or serious and earnest. The combination of both is sent to the AI as a mood description that shapes the narrative.

**Q. How long does generation take?**
A. Typically between 10 and 30 seconds depending on the selected story length and current API response times. A loading screen with a progress indicator and animated phrases is shown during this time.

---

## 12. Future Enhancements and References

### Future Enhancements

- **Story Chapters / Continuation** — Add a "Continue the Story" button that generates a follow-up chapter, allowing multi-part stories to be built incrementally.
- **Delete from Library** — Allow users to permanently delete saved stories from their library.
- **Story Covers** — Generate an AI-created cover image for each story using Google Gemini's image generation model and attach it to saved stories.
- **Export as PDF** — Allow users to download their story as a formatted PDF document.
- **Character Names Input** — Let users specify main character names before generation to give the story a more personal feel.
- **Story Rating** — Add thumbs up/down on the story output page to allow users to rate generated stories.
- **Tags and Search** — Add keyword-based search and tag filtering to the library page.
- **Reading Mode** — A clean, distraction-free full-screen reading view with font size controls and a light/sepia/dark theme toggle.
- **Story Word Count Display** — Show the actual word count of the generated story alongside the reading time estimate.
- **Mobile App** — A React Native version of Aurora Tales for iOS and Android.

### References

- Next.js Documentation — https://nextjs.org/docs
- React Documentation — https://react.dev
- Google Gemini API Documentation — https://ai.google.dev/docs
- Supabase Documentation — https://supabase.com/docs
- Drizzle ORM Documentation — https://orm.drizzle.team/docs
- Tailwind CSS Documentation — https://tailwindcss.com/docs
- shadcn/ui Documentation — https://ui.shadcn.com
- Supabase Auth with Next.js — https://supabase.com/docs/guides/auth/server-side/nextjs
- Vercel Deployment Guide — https://vercel.com/docs/frameworks/nextjs
