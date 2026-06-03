import {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  Table, TableRow, TableCell, WidthType, AlignmentType,
  PageBreak, BorderStyle, ShadingType, VerticalAlign,
  convertInchesToTwip, TableOfContents, StyleLevel,
  UnderlineType, Header, Footer, PageNumber, NumberFormat,
} from "docx";
import { writeFileSync } from "fs";

// ── Helpers ──────────────────────────────────────────────────────────────────

const AMBER = "D97706";   // amber-600 as accent
const DARK  = "1C1917";   // stone-900
const GRAY  = "57534E";   // stone-600
const WHITE = "FFFFFF";

const pageBreak = () => new Paragraph({ children: [new PageBreak()] });

const h1 = (text) => new Paragraph({
  text,
  heading: HeadingLevel.HEADING_1,
  spacing: { before: 400, after: 200 },
  border: { bottom: { color: AMBER, size: 6, style: BorderStyle.SINGLE, space: 6 } },
});

const h2 = (text) => new Paragraph({
  text,
  heading: HeadingLevel.HEADING_2,
  spacing: { before: 300, after: 150 },
});

const h3 = (text) => new Paragraph({
  text,
  heading: HeadingLevel.HEADING_3,
  spacing: { before: 200, after: 100 },
});

const para = (text, opts = {}) => new Paragraph({
  children: [new TextRun({ text, size: 24, font: "Calibri", ...opts })],
  spacing: { before: 100, after: 100 },
});

const bullet = (text) => new Paragraph({
  children: [new TextRun({ text, size: 24, font: "Calibri" })],
  bullet: { level: 0 },
  spacing: { before: 60, after: 60 },
});

const bold = (text) => new TextRun({ text, bold: true, size: 24, font: "Calibri" });
const normal = (text) => new TextRun({ text, size: 24, font: "Calibri" });
const colored = (text, color) => new TextRun({ text, size: 24, font: "Calibri", color });

const mixedPara = (...runs) => new Paragraph({ children: runs, spacing: { before: 100, after: 100 } });

const spacer = (lines = 1) => new Paragraph({
  children: [new TextRun({ text: "", size: 24 })],
  spacing: { before: 0, after: lines * 120 },
});

// ── Table helpers ─────────────────────────────────────────────────────────────

const tableCell = (text, isHeader = false, shade = false) => new TableCell({
  children: [new Paragraph({
    children: [new TextRun({
      text,
      bold: isHeader,
      size: isHeader ? 22 : 20,
      font: "Calibri",
      color: isHeader ? WHITE : DARK,
    })],
    alignment: AlignmentType.LEFT,
    spacing: { before: 60, after: 60 },
  })],
  margins: { top: 80, bottom: 80, left: 120, right: 120 },
  shading: isHeader
    ? { type: ShadingType.SOLID, color: AMBER, fill: AMBER }
    : shade
      ? { type: ShadingType.SOLID, color: "F5F5F4", fill: "F5F5F4" }
      : {},
  verticalAlign: VerticalAlign.CENTER,
});

const twoColTable = (rows) => new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  rows: [
    new TableRow({
      children: [tableCell("Item", true), tableCell("Detail", true)],
      tableHeader: true,
    }),
    ...rows.map(([a, b], i) => new TableRow({
      children: [tableCell(a, false, i % 2 === 0), tableCell(b, false, i % 2 === 0)],
    })),
  ],
  borders: {
    top:    { style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    left:   { style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    right:  { style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    insideH:{ style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    insideV:{ style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
  },
});

const scheduleTable = (rows) => new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  rows: [
    new TableRow({
      children: [
        tableCell("Sr. No.", true),
        tableCell("Month / Period", true),
        tableCell("Activity", true),
      ],
      tableHeader: true,
    }),
    ...rows.map(([n, m, a], i) => new TableRow({
      children: [
        tableCell(n, false, i % 2 === 0),
        tableCell(m, false, i % 2 === 0),
        tableCell(a, false, i % 2 === 0),
      ],
    })),
  ],
  borders: {
    top:    { style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    left:   { style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    right:  { style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    insideH:{ style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    insideV:{ style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
  },
});

const indexTable = (rows) => new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  rows: [
    new TableRow({
      children: [
        tableCell("Sr. No.", true),
        tableCell("Title", true),
        tableCell("Page No.", true),
      ],
      tableHeader: true,
    }),
    ...rows.map(([n, t, p], i) => new TableRow({
      children: [
        tableCell(n, false, i % 2 === 0),
        tableCell(t, false, i % 2 === 0),
        tableCell(p, false, i % 2 === 0),
      ],
    })),
  ],
  borders: {
    top:    { style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    left:   { style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    right:  { style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    insideH:{ style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
    insideV:{ style: BorderStyle.SINGLE, size: 4, color: "D6D3D1" },
  },
});

const codeBlock = (text) => new Paragraph({
  children: [new TextRun({ text, font: "Courier New", size: 18, color: GRAY })],
  shading: { type: ShadingType.SOLID, color: "F5F5F4", fill: "F5F5F4" },
  spacing: { before: 60, after: 60 },
  indent: { left: convertInchesToTwip(0.3) },
});

// ── Document sections ─────────────────────────────────────────────────────────

const coverPage = [
  spacer(4),
  new Paragraph({
    children: [new TextRun({
      text: "AURORA TALES",
      bold: true,
      size: 72,
      font: "Calibri",
      color: AMBER,
      allCaps: true,
    })],
    alignment: AlignmentType.CENTER,
  }),
  new Paragraph({
    children: [new TextRun({
      text: "AI-Powered Story Generation Web Application",
      size: 32,
      font: "Calibri",
      color: GRAY,
      italics: true,
    })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 400 },
  }),
  new Paragraph({
    children: [new TextRun({ text: "─".repeat(60), color: "D6D3D1", size: 20, font: "Calibri" })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 400 },
  }),
  new Paragraph({
    children: [new TextRun({ text: "Project Documentation", bold: true, size: 36, font: "Calibri", color: DARK })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 600 },
  }),
  spacer(2),
  new Paragraph({
    children: [bold("Submitted By:  "), normal("[YOUR FULL NAME]")],
    alignment: AlignmentType.CENTER,
    spacing: { before: 80, after: 80 },
  }),
  new Paragraph({
    children: [bold("Roll No.:  "), normal("[ROLL NUMBER]")],
    alignment: AlignmentType.CENTER,
    spacing: { before: 80, after: 80 },
  }),
  new Paragraph({
    children: [bold("Class / Division:  "), normal("[CLASS / DIVISION]")],
    alignment: AlignmentType.CENTER,
    spacing: { before: 80, after: 80 },
  }),
  new Paragraph({
    children: [bold("Academic Year:  "), normal("2025 – 2026")],
    alignment: AlignmentType.CENTER,
    spacing: { before: 80, after: 200 },
  }),
  spacer(1),
  new Paragraph({
    children: [bold("Under the Guidance of:  "), normal("[GUIDE NAME]")],
    alignment: AlignmentType.CENTER,
    spacing: { before: 80, after: 80 },
  }),
  new Paragraph({
    children: [new TextRun({ text: "[GUIDE DESIGNATION]", size: 22, font: "Calibri", color: GRAY, italics: true })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 200 },
  }),
  spacer(2),
  new Paragraph({
    children: [new TextRun({ text: "[COLLEGE / INSTITUTION NAME]", bold: true, size: 28, font: "Calibri", color: DARK })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 80, after: 80 },
  }),
  new Paragraph({
    children: [new TextRun({ text: "[DEPARTMENT NAME]", size: 24, font: "Calibri", color: GRAY })],
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 80 },
  }),
  pageBreak(),
];

const indexPage = [
  h1("Index"),
  spacer(1),
  indexTable([
    ["1",   "Developer Profile",         "3"],
    ["2",   "Proposed System",           "4"],
    ["3",   "Feasibility Study",         "5"],
    ["4",   "Need for the System",       "8"],
    ["5",   "Operating Environment",     "9"],
    ["6",   "Technologies Used",         "10"],
    ["7",   "Objectives of System",      "14"],
    ["8",   "Schedule of Work",          "15"],
    ["9",   "UML Diagrams",              "16"],
    ["9.1", "Use Case Diagram",          "16"],
    ["9.2", "ER Diagram",                "17"],
    ["9.3", "Class Diagram",             "18"],
    ["9.4", "Sequence Diagram",          "19"],
    ["9.5", "Deployment Diagram",        "20"],
    ["9.6", "Activity Diagram",          "21"],
    ["10",  "Screen Layouts",            "22"],
    ["11",  "User Manual",               "28"],
    ["12",  "Future Enhancements & References", "30"],
  ]),
  pageBreak(),
];

const developerProfile = [
  h1("1. Developer Profile"),
  para("Aurora Tales is an independent web application project developed as a college project to explore the integration of generative AI with modern full-stack web development. The application demonstrates real-world usage of Large Language Models (LLMs) for creative content generation, combined with full authentication, persistent storage, and sharing capabilities."),
  spacer(1),
  h2("Developer Details"),
  twoColTable([
    ["Developer Name", "[YOUR FULL NAME]"],
    ["Institution",    "[COLLEGE / INSTITUTION NAME]"],
    ["Department",     "[DEPARTMENT NAME]"],
    ["Email",          "[YOUR EMAIL ADDRESS]"],
    ["Academic Year",  "2025 – 2026"],
  ]),
  spacer(1),
  h2("Project Guide"),
  twoColTable([
    ["Guide Name",    "[GUIDE NAME]"],
    ["Designation",   "[DESIGNATION]"],
    ["Department",    "[DEPARTMENT NAME]"],
    ["Institution",   "[COLLEGE / INSTITUTION NAME]"],
  ]),
  pageBreak(),
];

const proposedSystem = [
  h1("2. Proposed System"),
  para("The aim of the proposed system is to provide users with an intelligent, interactive platform to generate, save, and share original short stories using the power of Large Language Model (LLM) AI."),
  spacer(1),
  bullet("The system accepts user-defined keywords (minimum 3), a genre selection, story length preference, and mood/tone parameters as input."),
  bullet("These inputs are processed and a detailed prompt is constructed and sent to the Google Gemini 2.5 Flash model via its REST API."),
  bullet("The AI generates a structured story response containing a title (plain string) and a full story body formatted in Markdown."),
  bullet("The story is rendered with proper typographic formatting — section headings, bold emphasis, and paragraph structure."),
  bullet("Users can regenerate the story with the same inputs, copy it as plain text, or save it to their personal account."),
  bullet("Saved stories are stored in a PostgreSQL database (via Supabase) and can be retrieved from a personal library page."),
  bullet("Saved stories can be shared publicly via a unique UUID-based URL — no sign-in required to read a shared story."),
  bullet("User authentication is handled securely via Google OAuth through Supabase Auth."),
  bullet("Custom genres can be entered by the user beyond the 25 preset options provided."),
  pageBreak(),
];

const feasibilityStudy = [
  h1("3. Feasibility Study"),
  para("Feasibility studies aim to objectively and rationally uncover the strengths and weaknesses of a proposed system. In its simplest terms, the two criteria to judge feasibility are cost required and value to be attained. The assessment of this project's feasibility is based on the following factors:"),
  spacer(1),
  bullet("Technical Feasibility"),
  bullet("Economic Feasibility"),
  bullet("Operational Feasibility"),
  spacer(1),

  h2("Technical Feasibility"),
  para("The technical feasibility was assessed in terms of the software, hardware, and expertise required to build and run the system."),
  spacer(1),
  h3("Development Side"),
  bullet("Next.js 15 (App Router) is a well-documented, widely supported framework with a large community and extensive official documentation."),
  bullet("Google Gemini AI API is accessible via a free-tier API key for development, requiring no hardware investment."),
  bullet("Supabase provides a hosted PostgreSQL database and Google OAuth authentication, eliminating the need to manage backend infrastructure."),
  bullet("All tools used are free and open-source with no licensing cost."),
  bullet("Development requires only a standard laptop with Node.js v22+ installed and a modern web browser."),
  spacer(1),
  h3("Client Side"),
  bullet("Only a modern web browser is required (Google Chrome, Firefox, Edge, Safari)."),
  bullet("No software installation is required on the client machine."),
  spacer(1),
  mixedPara(bold("Conclusion: "), normal("The system is technically feasible. All required tools and APIs are freely available, well-documented, and accessible without specialized hardware.")),
  spacer(1),

  h2("Economic Feasibility"),
  bullet("The development tools (Next.js, React, Tailwind CSS, Drizzle ORM) are entirely free and open-source."),
  bullet("Supabase provides a free tier supporting up to 500 MB of database storage and 50,000 monthly active users — sufficient for a college project."),
  bullet("Google Gemini API provides a free usage tier adequate for development and demonstration purposes."),
  bullet("Deployment is available at no cost via Vercel's free tier for student projects."),
  bullet("No additional hardware investment is required beyond a standard development machine."),
  spacer(1),
  mixedPara(bold("Conclusion: "), normal("The system is economically feasible. The total development cost is effectively zero at college project scale.")),
  spacer(1),

  h2("Operational Feasibility"),
  bullet("The system is designed with a clean, intuitive user interface requiring no prior training."),
  bullet("The end-to-end flow — entering keywords, selecting a genre, and generating a story — takes under 30 seconds."),
  bullet("Authentication is handled via Google Sign-In, a mechanism familiar to virtually all users."),
  bullet("The system reduces the creative barrier for users who wish to write stories but lack time or inspiration."),
  bullet("The system runs on serverless infrastructure, requiring no manual maintenance or server administration."),
  spacer(1),
  mixedPara(bold("Conclusion: "), normal("The system is operationally feasible. It is user-friendly, self-maintaining, and delivers clear and immediate value to its users.")),
  pageBreak(),
];

const needForSystem = [
  h1("4. Need for the System"),
  para("Creative writing is a skill many people wish to explore but find difficult to begin due to lack of inspiration, time, or writing experience. Existing tools either require significant effort or produce generic output without user control."),
  spacer(1),
  para("Aurora Tales addresses this gap by:"),
  spacer(1),
  bullet("Providing a guided input system (keywords, genre, mood) that gives users creative control without requiring them to write from scratch."),
  bullet("Leveraging state-of-the-art AI (Google Gemini 2.5 Flash) to produce high-quality, contextually relevant stories tailored precisely to user inputs."),
  bullet("Allowing users to refine results through regeneration, mood sliders, and length control."),
  bullet("Providing persistent storage so users can build a personal library of their generated stories."),
  bullet("Enabling story sharing via public links, allowing users to share their creations without requiring others to sign in."),
  spacer(1),
  para("The system is particularly useful for:"),
  bullet("Students looking for creative writing inspiration"),
  bullet("Writers seeking story starters or plot ideas"),
  bullet("Hobbyists who enjoy reading short AI-generated fiction"),
  bullet("Anyone who wants to explore AI-assisted creativity in an accessible format"),
  pageBreak(),
];

const operatingEnvironment = [
  h1("5. Operating Environment"),
  h2("Minimum Hardware Requirements (Development)"),
  twoColTable([
    ["Processor",         "Intel Core i3 or equivalent (2.0 GHz+)"],
    ["RAM",               "4 GB minimum, 8 GB recommended"],
    ["Storage",           "2 GB free disk space"],
    ["Internet",          "Required (for Gemini API and Supabase calls)"],
    ["Display",           "1280 × 720 minimum resolution"],
  ]),
  spacer(1),
  h2("On Developer's End"),
  twoColTable([
    ["Editor / IDE",      "Visual Studio Code"],
    ["Runtime",           "Node.js v22+"],
    ["Package Manager",   "npm"],
    ["Framework",         "Next.js 15.1.3 (App Router)"],
    ["UI Library",        "React 19"],
    ["Styling",           "Tailwind CSS 3.4"],
    ["ORM",               "Drizzle ORM 0.38.3"],
    ["Database",          "PostgreSQL via Supabase (Transaction Pooler)"],
    ["AI API",            "Google Gemini API (gemini-2.5-flash)"],
    ["Authentication",    "Supabase Auth — Google OAuth 2.0"],
    ["Version Control",   "Git / GitHub"],
    ["Deployment",        "Vercel"],
  ]),
  spacer(1),
  h2("On Client's End"),
  twoColTable([
    ["Web Browser",       "Google Chrome, Mozilla Firefox, Microsoft Edge, Safari (modern versions)"],
    ["Internet",          "Required"],
    ["Software",          "No additional installation needed"],
    ["Authentication",    "Google account required for save/library features"],
  ]),
  pageBreak(),
];

const technologiesUsed = [
  h1("6. Technologies Used"),

  h2("1. Next.js 15 (Full-Stack Framework)"),
  para("Next.js is a React-based full-stack web framework developed by Vercel. It supports both server-side rendering (SSR) and client-side rendering (CSR) within the same application using the App Router architecture."),
  spacer(1),
  para("Key features used in Aurora Tales:"),
  bullet("App Router — file-based routing with layouts, pages, and API routes co-located under src/app/."),
  bullet("Server Components — story reader pages (/library/[id], /story/[id]) are server-rendered, fetching data directly from the database."),
  bullet("Route Handlers — the /api/stories endpoint handles saving and retrieving stories server-side."),
  bullet("next/font — Google Fonts (Inter + Playfair Display) loaded with zero layout shift via built-in font optimization."),
  bullet("next/image — optimized image rendering for the application logo."),
  spacer(1),

  h2("2. React 19"),
  para("React is the industry-standard JavaScript library for building user interfaces. Aurora Tales uses React 19, the latest major version, with functional components and hooks throughout."),
  spacer(1),
  para("Key React hooks used:"),
  bullet("useState — manages form state (keywords, genre, length, mood slider values)."),
  bullet("useEffect — triggers story generation on page load with a guard against duplicate calls."),
  bullet("useRef — hasGenerated ref prevents duplicate API requests to Gemini."),
  bullet("useContext — shares prompt parameters across pages via PromptContext and OAuthContext."),
  spacer(1),

  h2("3. Google Gemini AI API"),
  para("Google Gemini is a family of multimodal large language models developed by Google DeepMind. Aurora Tales uses the gemini-2.5-flash model for story generation."),
  spacer(1),
  para("Integration details:"),
  bullet("The @google/generative-ai SDK (v0.21) interfaces with the Gemini API from the browser."),
  bullet("A structured natural language prompt is built from user inputs: keywords, genre, mood description, and word count target."),
  bullet("The model is instructed to return a valid JSON object with title (plain string) and story (Markdown body)."),
  bullet("The story uses ## headings for scene breaks, **bold** for emphasis, and paragraph breaks between scenes."),
  bullet("The response is parsed, code fences stripped, and rendered via a custom Markdown component."),
  spacer(1),

  h2("4. Supabase"),
  para("Supabase is an open-source Firebase alternative providing a hosted PostgreSQL database and authentication."),
  spacer(1),
  bullet("Supabase Auth — Google OAuth sign-in via @supabase/supabase-js. The authenticated user's UUID is stored as userId alongside saved stories."),
  bullet("PostgreSQL Database — stories are stored in stories_table accessed via Drizzle ORM using the Supabase connection string (transaction pooler on port 6543)."),
  spacer(1),

  h2("5. Drizzle ORM"),
  para("Drizzle is a TypeScript-first ORM for SQL databases providing type-safe query building."),
  spacer(1),
  para("Schema defined in src/db/schema.ts:"),
  bullet("usersTable — id (serial PK), name, age, email (unique)."),
  bullet("storiesTable — id (UUID PK), userId, title, story, genre, keywords (text[]), length (enum), createdAt (timestamp)."),
  bullet("storyLengthEnum — PostgreSQL enum: 'short' | 'medium' | 'long'."),
  bullet("Migrations managed via drizzle-kit generate and drizzle-kit migrate."),
  spacer(1),

  h2("6. Tailwind CSS"),
  para("Tailwind CSS is a utility-first CSS framework. Aurora Tales uses a custom warm/editorial dark theme:"),
  bullet("Background: hsl(24 9% 10%) — warm dark stone tone (lighter than pure black)."),
  bullet("Primary accent: hsl(38 90% 52%) — amber/gold for buttons, badges, and active states."),
  bullet("Typography: Inter (sans-serif UI) + Playfair Display (serif story content)."),
  bullet("All design tokens are CSS custom properties (HSL variables) mapped to Tailwind's color system."),
  spacer(1),

  h2("7. shadcn/ui"),
  para("shadcn/ui is a collection of accessible, composable UI components built on Radix UI primitives. Components used: Button, Input, Textarea, Progress, Card, Badge."),
  pageBreak(),
];

const objectives = [
  h1("7. Objectives of System"),
  para("The objectives of Aurora Tales are as follows:"),
  spacer(1),
  bullet("To provide users with an intuitive interface for generating original short stories using AI by specifying keywords, genre, length, and mood parameters."),
  bullet("To allow users to create accounts via Google Sign-In and maintain a personal library of saved stories."),
  bullet("To enable story regeneration with the same inputs, giving users multiple creative options without re-entering data."),
  bullet("To provide a story length control (Short ~500w / Medium ~1000w / Long ~2000w) so users can choose the depth of content."),
  bullet("To provide mood and tone sliders (Darkness and Seriousness) that influence the narrative style of the generated story."),
  bullet("To allow users to share generated stories publicly via a unique shareable URL accessible without login."),
  bullet("To render generated stories with proper typographic Markdown formatting (scene headings, bold emphasis, paragraph structure)."),
  bullet("To display reading time estimates on all story views to set reader expectations."),
  bullet("To allow users to copy stories as plain text to the clipboard for use outside the application."),
  bullet("To support custom genre input beyond the 25 preset genres provided in the interface."),
  pageBreak(),
];

const scheduleOfWork = [
  h1("8. Schedule of Work"),
  spacer(1),
  scheduleTable([
    ["1",  "October",              "Project ideation and topic selection"],
    ["2",  "November (Week 1)",    "Synopsis submission"],
    ["3",  "November (Week 2)",    "Requirements analysis and UML diagram design"],
    ["4",  "November (Week 3–4)", "Technology setup and project scaffolding"],
    ["5",  "December (Week 1)",    "Database schema design and Supabase setup"],
    ["6",  "December (Week 2)",    "Google OAuth integration via Supabase Auth"],
    ["7",  "December (Week 3)",    "Gemini API integration and basic story generation"],
    ["8",  "December (Week 4)",    "Generate form UI implementation"],
    ["9",  "January (Week 1)",     "Story output page and animated loading screen"],
    ["10", "January (Week 2)",     "Save, Share, Regenerate and Copy features"],
    ["11", "January (Week 3)",     "Library page and story reader pages (/library/[id], /story/[id])"],
    ["12", "January (Week 4)",     "Full UI remodel — warm editorial dark theme"],
    ["13", "February (Week 1)",    "Mood sliders, story length control, custom genre input"],
    ["14", "February (Week 2)",    "Bug fixes, testing, reading time estimate feature"],
    ["15", "February (Week 3)",    "Project documentation preparation"],
    ["16", "February (Week 4)",    "Final demo and project report submission"],
  ]),
  pageBreak(),
];

const umlDiagrams = [
  h1("9. UML Diagrams"),
  para("Note: The following diagrams are described textually. Please recreate them using a diagramming tool such as draw.io, Lucidchart, or Microsoft Visio before final submission."),
  spacer(1),

  h2("9.1 Use Case Diagram"),
  para("Actors: Guest User, Registered User, AI System (Gemini API)"),
  spacer(1),
  para("Guest User Use Cases:"),
  bullet("Generate Story"),
  bullet("View Public Story (via share link)"),
  bullet("Sign In with Google"),
  spacer(1),
  para("Registered User Use Cases (extends Guest):"),
  bullet("Save Story to Library"),
  bullet("View Personal Library"),
  bullet("Read Saved Story"),
  bullet("Share Story (copy public link)"),
  bullet("Regenerate Story"),
  bullet("Copy Story to Clipboard"),
  bullet("Sign Out"),
  spacer(1),
  para("AI System (Gemini) Use Cases:"),
  bullet("Receive and process story generation prompt"),
  bullet("Return structured JSON response { title, story }"),
  spacer(1),

  h2("9.2 ER Diagram"),
  para("Entities and Relationships:"),
  spacer(1),
  codeBlock("SUPABASE_AUTH_USERS"),
  codeBlock("  - id (UUID, PK)"),
  codeBlock("  - email"),
  codeBlock("  - user_metadata (name, avatar)"),
  spacer(1),
  codeBlock("STORIES_TABLE"),
  codeBlock("  - id (UUID, PK, defaultRandom)"),
  codeBlock("  - userId (TEXT, FK → supabase_auth.users.id)"),
  codeBlock("  - title (TEXT, NOT NULL)"),
  codeBlock("  - story (TEXT, NOT NULL)"),
  codeBlock("  - genre (TEXT, NOT NULL)"),
  codeBlock("  - keywords (TEXT[], NOT NULL)"),
  codeBlock("  - length (ENUM: short | medium | long, DEFAULT medium)"),
  codeBlock("  - createdAt (TIMESTAMP, DEFAULT NOW())"),
  spacer(1),
  para("Relationship: One Supabase Auth User → Many Stories (1:N). The userId in stories_table references the Supabase Auth user UUID."),
  spacer(1),

  h2("9.3 Class Diagram"),
  para("Key classes and their responsibilities:"),
  spacer(1),
  codeBlock("PromptContextProvider"),
  codeBlock("  Properties: keywords[], genre, additionalInfo, length, darkness, seriousness"),
  codeBlock("  Methods: setKeywords(), setGenre(), setLength(), setDarkness(), setSeriousness()"),
  spacer(1),
  codeBlock("OAuthProvider"),
  codeBlock("  Properties: user: User | null, isLoading: boolean"),
  codeBlock("  Methods: OAuthLogin(), OAuthSignOut(), checkAuthUser()"),
  spacer(1),
  codeBlock("GeminiService  [src/app/generate/output/gemini.ts]"),
  codeBlock("  Methods: generateContent(prompt: string): Promise<string>"),
  spacer(1),
  codeBlock("StoriesAPIRoute  [src/app/api/stories/route.ts]"),
  codeBlock("  Methods: POST(body: StoryPayload): { id: string }"),
  codeBlock("           GET(userId: string): Story[]"),
  spacer(1),
  codeBlock("StoryContent  [src/components/StoryContent.tsx]"),
  codeBlock("  Properties: content: string"),
  codeBlock("  Methods: parseInline(text): ReactNode[], render(): JSX.Element"),
  spacer(1),
  codeBlock("StoryCard  [src/components/StoryCard.tsx]"),
  codeBlock("  Properties: id, title, genre, keywords[], length, createdAt"),
  spacer(1),

  h2("9.4 Sequence Diagram"),
  h3("Story Generation Flow"),
  codeBlock("User ──fill form──► GeneratePage"),
  codeBlock("User ──click Generate──► GeneratePage"),
  codeBlock("GeneratePage ──set context values──► PromptContext"),
  codeBlock("GeneratePage ──redirect──► OutputPage"),
  codeBlock("OutputPage ──build prompt──► getPromptInput()"),
  codeBlock("OutputPage ──POST prompt──► Gemini API"),
  codeBlock("Gemini API ──returns JSON { title, story }──► OutputPage"),
  codeBlock("OutputPage ──setResponse()──► React State"),
  codeBlock("OutputPage ──renders story──► User"),
  spacer(1),
  h3("Save and Share Flow"),
  codeBlock("User ──click Save──► OutputPage"),
  codeBlock("OutputPage ──POST /api/stories { userId, title, story, genre, keywords, length }──► API Route"),
  codeBlock("API Route ──INSERT INTO stories_table──► PostgreSQL (Supabase)"),
  codeBlock("PostgreSQL ──returns { id }──► API Route"),
  codeBlock("API Route ──returns { id }──► OutputPage"),
  codeBlock("OutputPage ──setSavedStoryId(id)──► React State"),
  codeBlock("User ──click Share Link──► OutputPage"),
  codeBlock("OutputPage ──clipboard.writeText(origin + /story/ + id)──► Browser Clipboard"),
  codeBlock("AnyUser ──visits /story/[id]──► PublicStoryPage (Server Component)"),
  codeBlock("PublicStoryPage ──SELECT * FROM stories_table WHERE id = ?──► PostgreSQL"),
  codeBlock("PostgreSQL ──returns story row──► PublicStoryPage"),
  codeBlock("PublicStoryPage ──renders story──► AnyUser"),
  spacer(1),

  h2("9.5 Deployment Diagram"),
  codeBlock("┌──────────────────────────────────────────────────────────┐"),
  codeBlock("│                  CLIENT BROWSER                          │"),
  codeBlock("│  React 19 SPA (client components)                       │"),
  codeBlock("│  Gemini API called directly (NEXT_PUBLIC_ key)          │"),
  codeBlock("└─────────────────────┬────────────────────────────────────┘"),
  codeBlock("                      │ HTTPS"),
  codeBlock("┌─────────────────────▼────────────────────────────────────┐"),
  codeBlock("│                 VERCEL (Next.js Server)                   │"),
  codeBlock("│  Server Components  │  API Routes (/api/stories)         │"),
  codeBlock("│  Static assets, fonts, optimized images                  │"),
  codeBlock("└──────────┬──────────────────────────────────┬────────────┘"),
  codeBlock("           │ Supabase JS SDK                  │ postgres-js"),
  codeBlock("┌──────────▼──────────┐        ┌─────────────▼────────────┐"),
  codeBlock("│  SUPABASE AUTH       │        │  SUPABASE POSTGRESQL DB   │"),
  codeBlock("│  Google OAuth        │        │  stories_table            │"),
  codeBlock("│  JWT Sessions        │        │  users_table              │"),
  codeBlock("└─────────────────────┘        └──────────────────────────┘"),
  spacer(1),

  h2("9.6 Activity Diagram"),
  h3("Story Generation Activity"),
  codeBlock("START"),
  codeBlock("  │"),
  codeBlock("  ▼"),
  codeBlock("User fills form (keywords, genre, length, mood)"),
  codeBlock("  │"),
  codeBlock("  ▼"),
  codeBlock("Validate: ≥3 keywords AND genre selected?"),
  codeBlock("  ├── NO  ──► Show hint message ──► Back to form"),
  codeBlock("  │"),
  codeBlock("  ▼ YES"),
  codeBlock("Redirect to /generate/output"),
  codeBlock("  │"),
  codeBlock("  ▼"),
  codeBlock("Build Gemini prompt from context values"),
  codeBlock("  │"),
  codeBlock("  ▼"),
  codeBlock("Call Gemini API (gemini-2.5-flash)"),
  codeBlock("  ├── Error ──► Show error state"),
  codeBlock("  │"),
  codeBlock("  ▼ Success"),
  codeBlock("Parse JSON response { title, story }"),
  codeBlock("  │"),
  codeBlock("  ▼"),
  codeBlock("Render story with Markdown formatting"),
  codeBlock("  │"),
  codeBlock("  ▼"),
  codeBlock("User action:"),
  codeBlock("  ├── Regenerate ──► Reset state ──► Back to Build prompt"),
  codeBlock("  ├── Copy ───────► Write plain text to clipboard"),
  codeBlock("  ├── Save ───────► Logged in? ──NO──► Show sign-in hint"),
  codeBlock("  │                            └─YES──► POST /api/stories"),
  codeBlock("  │                                     ──► setSavedStoryId"),
  codeBlock("  │                                     ──► Show Share button"),
  codeBlock("  └── Share ──────► Copy /story/[id] URL to clipboard"),
  codeBlock("END"),
  pageBreak(),
];

const screenLayouts = [
  h1("10. Screen Layouts"),
  para("The following section describes the layout and elements of each screen in the Aurora Tales application."),
  spacer(1),

  h2("Home Page"),
  para("The home page presents the Aurora Tales brand in a minimal, editorial dark style. The background is a warm dark tone (not pure black) to reduce eye strain. The content is center-aligned."),
  bullet("Overline: 'AI Story Generation' — small amber uppercase tracking text"),
  bullet("H1: 'Aurora Tales' — Playfair Display serif, large (7xl), warm off-white"),
  bullet("Subtitle: Describes the app purpose — muted stone color"),
  bullet("Welcome message: 'Welcome back, [First Name]' — shown only when signed in"),
  bullet("CTA Button: 'Begin Writing' — amber background, dark text, navigates to /generate"),
  spacer(1),

  h2("Navigation Bar"),
  para("Sticky top navigation bar with a frosted glass backdrop blur effect."),
  bullet("Left: Aurora Tales logo image"),
  bullet("Right: 'Generate' link, 'Library' link, Auth button"),
  bullet("Auth button (signed out): 'Sign In' with Google icon — outlined amber hover"),
  bullet("Auth button (signed in): First name text + 'Sign Out' ghost button"),
  spacer(1),

  h2("Generate Form Page"),
  para("A single-column form (max-width 480px, centered) with the following sections:"),
  spacer(1),
  mixedPara(bold("Keywords: "), normal("Text input with + icon button. Press Enter or click + to add. Shows keyword count hint (e.g. '2 / min 3'). Added keywords display as small bordered chips with × remove button. Duplicate keywords are rejected.")),
  spacer(1),
  mixedPara(bold("Genre: "), normal("25 preset genre pills (rounded border, text only). One can be selected at a time — active state is amber tint. Below the presets, a 'custom genre' text input allows any genre to be entered; active custom genre shows as an amber chip with a label 'Custom genre'.")),
  spacer(1),
  mixedPara(bold("Length: "), normal("3-column grid of buttons: Short (~500 words), Medium (~1000 words), Long (~2000 words). Selected button highlighted in amber.")),
  spacer(1),
  mixedPara(bold("Mood & Tone: "), normal("Two range sliders. Darkness (Light → Dark) and Tone (Playful → Serious). Labels update live (e.g. 'Balanced', 'Dark', 'Playful').")),
  spacer(1),
  mixedPara(bold("Notes (Optional): "), normal("3-row textarea for extra instructions (e.g. 'add a plot twist').")),
  spacer(1),
  mixedPara(bold("Generate Story Button: "), normal("Full-width amber button. Disabled until 3 keywords and a genre are selected. Live hint shows what is still needed.")),
  spacer(1),

  h2("Loading Screen"),
  para("Centered on a full-height page. Elements:"),
  bullet("Pulsing ✦ icon with soft amber ping animation"),
  bullet("Cycling phrase — changes every 2.2 seconds with fade-in animation"),
  bullet("10 phrases: 'Weaving your narrative…', 'Breathing life into characters…', 'Painting the scene…', etc."),
  bullet("Thin amber progress bar (0.5px height) with smooth transition"),
  bullet("Percentage counter below the bar"),
  spacer(1),

  h2("Story Output Page"),
  para("After generation, the page shows the following sections:"),
  spacer(1),
  mixedPara(bold("Header (above divider): "), normal("Genre badge (amber) + Length badge (outlined) + Reading time badge (e.g. '5 min read'). Story title in large Playfair Display serif. Keywords as '·' separated muted text.")),
  spacer(1),
  mixedPara(bold("Story Body: "), normal("Full Markdown-rendered story. ## scene headings in serif medium weight. **bold** text for key moments. Serif paragraphs with 1.9 line-height.")),
  spacer(1),
  mixedPara(bold("Action Row (below divider): "), normal("↺ Regenerate, Copy Story, Save Story (amber, signed-in only, becomes 'Saved ✓'), Share Link (appears after save, copies URL).")),
  spacer(1),

  h2("Library Page"),
  para("Accessible via the 'Library' nav link. Requires sign-in."),
  bullet("Not signed in: centered message + Sign In button"),
  bullet("Loading: spinner / loading message"),
  bullet("Empty: 'No stories yet' with link to /generate"),
  bullet("Populated: responsive grid (1 / 2 / 3 columns). Header shows 'My Library' + story count + '+ New Story' button."),
  spacer(1),

  h2("Story Card (Library Grid)"),
  bullet("Genre badge (amber) + Length badge (outlined)"),
  bullet("Story title — 2-line clamp, Playfair Display serif"),
  bullet("Keywords — 1-line clamp, muted stone color"),
  bullet("Date formatted (e.g. 'Jun 3, 2026') + reading time estimate"),
  bullet("'Read →' link to /library/[id]"),
  spacer(1),

  h2("Story Reader Page — Library (/library/[id])"),
  para("Server-rendered page. Same editorial layout as the output page:"),
  bullet("'← Back to Library' link at top"),
  bullet("Genre + length badges, title in large serif, keywords, date + reading time"),
  bullet("Full Markdown story body"),
  spacer(1),

  h2("Story Reader Page — Public Share (/story/[id])"),
  para("Publicly accessible, no sign-in required. Same layout as library reader but:"),
  bullet("No back link"),
  bullet("'Want to write your own story?' + 'Create a Story →' CTA at the bottom"),
  bullet("SEO metadata generated server-side: page title = '[Story Title] — Aurora Tales'"),
  pageBreak(),
];

const userManual = [
  h1("11. User Manual"),
  spacer(1),

  mixedPara(bold("Q: How do I generate a story?")),
  para("A: Navigate to the Generate page from the top navigation bar. Add at least 3 keywords by typing in the keyword field and pressing Enter or clicking the + button. Select a genre from the preset list, or type a custom genre below the presets. Optionally choose a story length and adjust the mood sliders. Click 'Generate Story'. The story will appear after a few seconds."),
  spacer(1),

  mixedPara(bold("Q: Can I use a genre not in the list?")),
  para("A: Yes. Below the 25 preset genre pills there is an input labelled 'Or type a custom genre…'. Type your genre and press Enter or click + to set it as the active genre. It will appear as an amber chip with a 'Custom genre' label."),
  spacer(1),

  mixedPara(bold("Q: Why is the Generate Story button greyed out?")),
  para("A: The button requires at least 3 keywords and one genre to be selected before it activates. A hint below the button tells you exactly what is still needed (e.g. '2 more keywords needed' or 'Select a genre to continue')."),
  spacer(1),

  mixedPara(bold("Q: How do I regenerate a story with the same inputs?")),
  para("A: On the story output page, click the '↺ Regenerate' button. The page will reset and generate a new story using the same keywords, genre, length, and mood settings. No navigation is required."),
  spacer(1),

  mixedPara(bold("Q: How do I save a story?")),
  para("A: You must be signed in with your Google account. After a story is generated, click the 'Save Story' button (amber). The button will change to 'Saved ✓' once the story is stored in your library."),
  spacer(1),

  mixedPara(bold("Q: How do I share a story?")),
  para("A: First save the story. Once saved, a 'Share Link' button appears. Click it to copy a public URL to your clipboard (e.g. yoursite.com/story/[unique-id]). Anyone with that link can read the story without signing in."),
  spacer(1),

  mixedPara(bold("Q: Where can I find my saved stories?")),
  para("A: Click 'Library' in the top navigation bar. All your saved stories are displayed in a grid. Click 'Read →' on any card to open the full story."),
  spacer(1),

  mixedPara(bold("Q: Can I delete a story from my library?")),
  para("A: Story deletion is not available in the current version. It is planned as a future enhancement."),
  spacer(1),

  mixedPara(bold("Q: How do I copy the story text?")),
  para("A: Click 'Copy Story' on the output page. The story is copied to your clipboard as plain text with all Markdown symbols removed, ready to paste into any application."),
  spacer(1),

  mixedPara(bold("Q: What do the mood sliders do?")),
  para("A: The Darkness slider controls whether the story's tone is light and uplifting or dark and heavy. The Tone slider controls whether the writing style is playful and humorous or serious and earnest. Both values are sent to the AI as a mood description that shapes the narrative."),
  spacer(1),

  mixedPara(bold("Q: How long does story generation take?")),
  para("A: Typically between 10 and 30 seconds depending on the selected story length and current Gemini API response times. An animated loading screen with a progress indicator and cycling phrases is displayed during this time."),
  spacer(1),

  mixedPara(bold("Q: Do I need an account to read a shared story?")),
  para("A: No. Public story links (/story/[id]) are accessible to anyone without signing in. Only saving and viewing your own library requires a Google account."),
  pageBreak(),
];

const futureEnhancements = [
  h1("12. Future Enhancements and References"),
  spacer(1),

  h2("Future Enhancements"),
  bullet("Story Chapters / Continuation — Add a 'Continue the Story' button that generates a follow-up chapter, enabling multi-part stories built incrementally."),
  bullet("Delete from Library — Allow users to permanently delete saved stories from their personal library."),
  bullet("Story Cover Images — Generate an AI-created cover image for each story using Google Gemini's image generation model."),
  bullet("Export as PDF — Allow users to download their story as a formatted PDF document."),
  bullet("Character Names Input — Let users specify main character names before generation to personalise the story."),
  bullet("Story Rating — Thumbs up/down on the output page to allow users to rate generated stories."),
  bullet("Tags and Search — Add keyword-based search and genre/tag filtering to the library page."),
  bullet("Reading Mode — A distraction-free full-screen reading view with font size controls and light/sepia/dark theme."),
  bullet("Story Word Count Display — Show the actual word count of the generated story alongside the reading time estimate."),
  bullet("Mobile Application — A React Native version of Aurora Tales for iOS and Android platforms."),
  spacer(1),

  h2("References"),
  bullet("Next.js Documentation — https://nextjs.org/docs"),
  bullet("React Documentation — https://react.dev"),
  bullet("Google Gemini API Documentation — https://ai.google.dev/docs"),
  bullet("Supabase Documentation — https://supabase.com/docs"),
  bullet("Drizzle ORM Documentation — https://orm.drizzle.team/docs"),
  bullet("Tailwind CSS Documentation — https://tailwindcss.com/docs"),
  bullet("shadcn/ui Documentation — https://ui.shadcn.com"),
  bullet("Supabase Auth with Next.js — https://supabase.com/docs/guides/auth/server-side/nextjs"),
  bullet("Vercel Deployment Guide — https://vercel.com/docs/frameworks/nextjs"),
  bullet("Google OAuth 2.0 Documentation — https://developers.google.com/identity/protocols/oauth2"),
];

// ── Assemble Document ─────────────────────────────────────────────────────────

const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: "Calibri", size: 24, color: DARK },
        paragraph: { spacing: { line: 276 } },
      },
    },
    paragraphStyles: [
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        run: { bold: true, size: 36, color: DARK, font: "Calibri" },
        paragraph: { spacing: { before: 400, after: 200 } },
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        run: { bold: true, size: 28, color: AMBER, font: "Calibri" },
        paragraph: { spacing: { before: 300, after: 150 } },
      },
      {
        id: "Heading3",
        name: "Heading 3",
        basedOn: "Normal",
        next: "Normal",
        run: { bold: true, size: 24, color: GRAY, font: "Calibri" },
        paragraph: { spacing: { before: 200, after: 100 } },
      },
    ],
  },
  sections: [{
    properties: {
      page: {
        margin: {
          top:    convertInchesToTwip(1),
          bottom: convertInchesToTwip(1),
          left:   convertInchesToTwip(1.25),
          right:  convertInchesToTwip(1.25),
        },
      },
    },
    children: [
      ...coverPage,
      ...indexPage,
      ...developerProfile,
      ...proposedSystem,
      ...feasibilityStudy,
      ...needForSystem,
      ...operatingEnvironment,
      ...technologiesUsed,
      ...objectives,
      ...scheduleOfWork,
      ...umlDiagrams,
      ...screenLayouts,
      ...userManual,
      ...futureEnhancements,
    ],
  }],
});

const buffer = await Packer.toBuffer(doc);
writeFileSync("docs/Aurora-Tales-Project-Documentation.docx", buffer);
console.log("✓ Generated: docs/Aurora-Tales-Project-Documentation.docx");
