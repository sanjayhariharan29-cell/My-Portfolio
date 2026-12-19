import type { GazetteData, ProjectStory } from "@/types/gazette";

/**
 * Single editable source of truth for The Hariharan Gazette.
 * Update profile, projects, experience, skills, certifications, and leadership here
 * without touching layout or component files.
 *
 * Strictly factual: no invented metrics, user counts, awards, testimonials, or phone numbers.
 */
export const gazetteData: GazetteData = {
  edition: {
    title: "The Hariharan Gazette",
    editionLabel: "Coimbatore Edition",
    motto: "All the code that's fit to ship",
    volumeIssue: "Vol. I — No. 1",
    location: "Coimbatore, Tamil Nadu",
    dateLabel: "December 19, 2026",
    priceLabel: "Price: one conversation",
    // TODO: Replace with production Vercel domain before launch
    siteUrl: "https://hariharangazette.example.com",
  },

  profile: {
    name: "Sanjay Hariharan",
    headlineRole: "AI & ML Engineering student and full-stack developer",
    degree: "B.Tech, AI & ML Engineering",
    institution: "HiCET Coimbatore",
    years: "2025–2029",
    cgpa: "9.0",
    location: "Coimbatore, Tamil Nadu",
    seeking: "Seeking an AI/ML or software engineering internship.",
    positioning:
      "I build AI-powered products end to end: backend, interface and deployment.",
    email: "sanjayhariharan29@gmail.com",
    githubUrl: "https://github.com/sanjayhariharan29-cell",
    githubLabel: "github.com/sanjayhariharan29-cell",
    linkedinUrl: "https://linkedin.com/in/sanjay-hariharan-29",
    linkedinLabel: "linkedin.com/in/sanjay-hariharan-29",
    // TODO: Replace public/Sanjay_Hariharan_Resume.pdf with the final resume PDF
    resumePath: "/Sanjay_Hariharan_Resume.pdf",
    resumeTodo: "Placeholder resume PDF — replace before publishing.",
    // TODO: Replace pitch-black placeholder public/images/sanjay.jpg with Sanjay's portrait photo
    portraitPath: "/images/sanjay.jpg",
    portraitAlt: "Portrait of Sanjay Hariharan",
    portraitCaption: "The author, Coimbatore.",
  },

  experience: [
    {
      role: "Full Stack Development Intern",
      company: "Thiranex",
      location: "Remote",
      period: "Jul–Aug 2026",
      highlights: [
        "Shipped full-stack features and modules across the application.",
        "Debugged production issues and supported release stability.",
        "Supported deployment workflows and delivered with the team on schedule.",
      ],
    },
  ],

  leadProjectSlug: "weathergpt",

  projects: [
    {
      slug: "weathergpt",
      editionLabel: "Page 2 · Lead Dispatch",
      kicker: "SIH 2026 · MoES / IMD",
      headline:
        "WeatherGPT Turns Raw Forecasts into Role-Specific Decisions in Three Languages",
      deck: "A conversational weather reasoning engine built for farmers, fishermen, and commuters across Tamil, Hindi, and English.",
      byline: "By Sanjay Hariharan · Team Lead & AI/Backend Lead",
      role: "Team Lead & AI/Backend Lead",
      context: "Smart India Hackathon 2026 (MoES / IMD)",
      status: "In progress",
      // TODO: Confirm current WeatherGPT build/submission status
      statusTodo: "TODO: confirm WeatherGPT current status",
      summary:
        "Conversational decision engine turning forecast data into role-specific alerts with a reasoning layer, confidence scoring, and multilingual voice and text.",
      frontBody: [
        "Weather forecasts are abundant, yet raw meteorological tables rarely tell a farmer when to irrigate, a fisherman when to stay ashore, or a commuter which route faces waterlogging. WeatherGPT frames forecasting as a conversational decision problem—turning structured environmental feeds into concise, role-specific guidance grounded in verifiable sources.",
        "Built for Smart India Hackathon 2026 under the MoES/IMD problem track, the backend brings together Open-Meteo, NASA POWER/ERA5, and IMD bulletins through a FastAPI service backed by PostgreSQL and SQLAlchemy. Rather than piping raw prompts directly to a language model, the system introduces an explicit weather reasoning layer and confidence scoring step so advisories carry traceable context.",
        "To serve diverse audiences on the ground, the engine supports multilingual voice and text interaction in Tamil, Hindi, and English. An LLM and retrieval-augmented generation (RAG) pipeline grounds responses in incoming bulletin records and forecast data instead of generic model recall.",
        "As Team Lead and AI/Backend Lead, I am directing the system architecture, data ingestion flow, and API layer while coordinating integration across the team. Work on WeatherGPT is currently in progress as the reasoning pipeline and advisory interface are refined.",
      ],
      pullQuote:
        "Turning forecast tables into role-specific alerts grounded in Open-Meteo, NASA POWER/ERA5, and IMD bulletins.",
      stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "LLM + RAG"],
      plate: {
        // TODO: Replace with real WeatherGPT architecture diagram or screenshot
        src: "/images/plate-weathergpt.png",
        alt: "Editorial halftone placeholder plate for WeatherGPT",
        caption:
          "Fig. 1 — WeatherGPT dispatch plate (TODO: replace with real system screenshot).",
        width: 960,
        height: 540,
        todo: true,
      },
      isLead: true,
      caseStudy: {
        problem: [
          "Standard forecast outputs present numbers—temperature, wind speed, rainfall probability—without translating what those signals mean for different livelihoods and daily decisions.",
          "Farmers, fishermen, and commuters each require distinct thresholds, risk phrasing, and language access in Tamil, Hindi, or English.",
        ],
        approach: [
          "Combine multiple authoritative feeds—Open-Meteo, NASA POWER/ERA5, and IMD bulletins—into a unified backend ingestion and storage schema using PostgreSQL and SQLAlchemy.",
          "Separate retrieval and reasoning from final phrasing: a weather reasoning layer evaluates forecast context and assigns confidence scoring before an LLM + RAG pipeline composes the role-specific response.",
          "Expose the engine over FastAPI to support both text and voice interaction across Tamil, Hindi, and English.",
        ],
        built: [
          "Led the team and designed the AI and backend architecture for the SIH 2026 MoES/IMD track.",
          "Implemented the FastAPI service layer, PostgreSQL/SQLAlchemy data models, and RAG-grounded conversational decision flow.",
          "Structured role-specific alert generation tailored for farmers, fishermen, and commuters with confidence scoring.",
        ],
        notes: [
          "Project status: In progress (TODO: confirm final deployment and evaluation milestone).",
          "Data sources integrated or targeted in the architecture: Open-Meteo, NASA POWER/ERA5, and IMD bulletins.",
        ],
        links: [
          {
            label: "Repository (TODO)",
            href: "#todo-weathergpt-repo",
            todo: true,
            todoNote: "TODO: add GitHub repository URL for WeatherGPT",
          },
          {
            label: "Live Demo (TODO)",
            href: "#todo-weathergpt-demo",
            todo: true,
            todoNote: "TODO: add live deployment URL for WeatherGPT",
          },
        ],
      },
    },
    {
      slug: "campusplayer",
      editionLabel: "Page 3 · Education & Video",
      kicker: "MSME Idea Hackathon 6.0 · Round 3",
      headline: "CampusPlayer Builds Multi-Tenant Video Learning with a Lecture Copilot",
      deck: "Adaptive HLS streaming, background media jobs, attendance analytics, and gamified study quests in one LMS.",
      byline: "By Sanjay Hariharan",
      role: "Full-Stack & Systems Developer",
      context: "MSME Idea Hackathon 6.0 (Round 3 for HiCET)",
      status: "Round 3",
      summary:
        "Multi-tenant LMS featuring RBAC, adaptive HLS video delivery, background workers, Gemini lecture copilot, attendance analytics, and parent notifications.",
      frontBody: [
        "CampusPlayer reimagines the campus learning management system around reliable media delivery and active engagement. Built on Flask and PostgreSQL with role-based access control, it separates tenant spaces while uniting students, instructors, and parents in one platform.",
        "Recorded lectures pass through FFmpeg pipelines orchestrated by Redis and Celery workers for adaptive HLS streaming, keeping heavy processing off the web request thread. Alongside video playback, a Gemini-powered lecture copilot, attendance analytics, parent notifications, and gamified XP with daily quests support day-to-day learning.",
      ],
      pullQuote:
        "FFmpeg, Redis, and Celery keep adaptive HLS transcoding decoupled from the classroom request cycle.",
      stack: [
        "Python",
        "Flask",
        "PostgreSQL",
        "Redis",
        "Celery",
        "FFmpeg",
        "JavaScript",
        "HLS",
      ],
      plate: {
        // TODO: Replace with real CampusPlayer screenshot
        src: "/images/plate-campusplayer.png",
        alt: "Editorial halftone placeholder plate for CampusPlayer",
        caption:
          "Fig. 2 — CampusPlayer plate (TODO: replace with real application screenshot).",
        width: 800,
        height: 480,
        todo: true,
      },
      caseStudy: {
        problem: [
          "Educational institutions need multi-tenant course portals that handle video playback reliably across varied network conditions while giving students, teachers, and parents role-appropriate visibility.",
          "Heavy video processing cannot block standard web requests, and passive playback alone leaves little room for guided revision or consistent attendance tracking.",
        ],
        approach: [
          "Use Flask with PostgreSQL to enforce multi-tenant data isolation and role-based access control.",
          "Offload video transcoding and packaging to background Celery workers backed by Redis, invoking FFmpeg to produce adaptive HLS streams.",
          "Pair media delivery with a Gemini lecture copilot, attendance analytics, parent notifications, and gamified XP plus daily quests.",
        ],
        built: [
          "Multi-tenant LMS backend with role-based access control in Python, Flask, and PostgreSQL.",
          "Asynchronous video pipeline using Redis, Celery, FFmpeg, and adaptive HLS streaming.",
          "JavaScript client interface integrating the Gemini lecture copilot, attendance analytics, parent notifications, XP, and daily quests.",
        ],
        notes: [
          "Selected for MSME Idea Hackathon 6.0, Round 3 representing HiCET.",
        ],
        links: [
          {
            label: "Repository (TODO)",
            href: "#todo-campusplayer-repo",
            todo: true,
            todoNote: "TODO: add GitHub repository URL for CampusPlayer",
          },
          {
            label: "Live Demo (TODO)",
            href: "#todo-campusplayer-demo",
            todo: true,
            todoNote: "TODO: add live demo URL for CampusPlayer",
          },
        ],
      },
    },
    {
      slug: "klaus",
      editionLabel: "Page 4 · Personal Productivity",
      kicker: "Personal Project · Web App",
      headline: "KLAUS Pairs Calm Task Planning with Resilient AI Breakdowns",
      deck: "Tasks, goals, streaks, XP, Focus Mode, and Gemini planning backed by deterministic fallback logic.",
      byline: "By Sanjay Hariharan",
      role: "Creator & Full-Stack Developer",
      context: "Personal Project",
      status: "Built",
      summary:
        "Personal productivity app built with React, Vite, Tailwind, Supabase, and Gemini—featuring RLS security and deterministic task breakdown fallbacks.",
      frontBody: [
        "KLAUS brings daily execution and longer-term reflection into a single workspace: tasks, goals, analytics, streaks, XP, and a dedicated Focus Mode. The frontend is built with React, Vite, and Tailwind CSS and deployed on Vercel.",
        "When users need help decomposing a daunting task, KLAUS invokes Gemini to propose concrete steps—and switches seamlessly to a deterministic fallback whenever the AI service is unavailable. User accounts and records are protected end to end with Supabase Auth and PostgreSQL Row-Level Security.",
      ],
      pullQuote:
        "AI task breakdown stays useful only when a deterministic fallback catches what an API outage drops.",
      stack: [
        "React",
        "Vite",
        "Tailwind",
        "Supabase",
        "PostgreSQL",
        "Gemini",
        "Vercel",
      ],
      plate: {
        // TODO: Replace with real KLAUS screenshot
        src: "/images/plate-klaus.png",
        alt: "Editorial halftone placeholder plate for KLAUS",
        caption:
          "Fig. 3 — KLAUS workspace plate (TODO: replace with real application screenshot).",
        width: 800,
        height: 480,
        todo: true,
      },
      caseStudy: {
        problem: [
          "Overwhelming tasks stall momentum, yet purely AI-dependent planners break down whenever rate limits, network hiccups, or missing keys interrupt a call.",
          "Personal planning data also demands strict per-user isolation directly at the database layer.",
        ],
        approach: [
          "Build a fast single-page application using React, Vite, and Tailwind CSS, hosted on Vercel.",
          "Enforce user ownership in PostgreSQL via Supabase Auth and Row-Level Security (RLS) policies.",
          "Design Gemini task breakdown with a deterministic fallback path so breaking work into steps remains reliable at all times.",
        ],
        built: [
          "Complete task, goal, analytics, streak, XP, and Focus Mode experience.",
          "Gemini-assisted task breakdown paired with deterministic fallback logic.",
          "Supabase Auth and PostgreSQL Row-Level Security integration deployed to Vercel.",
        ],
        notes: [
          "Built as a personal end-to-end product covering interface, database security, AI integration, and deployment.",
        ],
        links: [
          {
            label: "Repository (TODO)",
            href: "#todo-klaus-repo",
            todo: true,
            todoNote: "TODO: add GitHub repository URL for KLAUS",
          },
          {
            label: "Live Demo (TODO)",
            href: "#todo-klaus-demo",
            todo: true,
            todoNote: "TODO: add Vercel live URL for KLAUS",
          },
        ],
      },
    },
    {
      slug: "safeecho",
      editionLabel: "Page 5 · Civic Safety",
      kicker: "IDS Child Safety Hackathon",
      headline: "SafeEcho Connects Incident Reporting, SOS Circles, and Daily Check-Ins",
      deck: "A lightweight Flask safety companion built for rapid reporting, mood check-ins, and trusted-circle SOS alerts.",
      byline: "By Sanjay Hariharan",
      role: "Full-Stack Developer",
      context: "IDS Child Safety Hackathon",
      status: "Hackathon Build",
      summary:
        "Child safety web application with incident reporting, emergency SOS to a trusted circle, mood check-ins, and a safety dashboard.",
      frontBody: [
        "SafeEcho approaches personal and child safety with clear, low-friction workflows rather than buried menus. Built with Python, Flask, SQLite, JavaScript, and the Gemini API, it centres on four pillars: incident reporting, emergency SOS with a trusted circle, mood check-ins, and a consolidated safety dashboard.",
        "By keeping persistence lightweight with SQLite and pairing a clean JavaScript interface with Flask endpoints and Gemini assistance, the prototype stays approachable to navigate during stressful moments.",
      ],
      pullQuote:
        "Safety tools succeed on clarity: incident reporting, trusted-circle SOS, and mood check-ins within immediate reach.",
      stack: ["Python", "Flask", "SQLite", "JavaScript", "Gemini API"],
      plate: {
        // TODO: Replace with real SafeEcho screenshot
        src: "/images/plate-safeecho.png",
        alt: "Editorial halftone placeholder plate for SafeEcho",
        caption:
          "Fig. 4 — SafeEcho plate (TODO: replace with real application screenshot).",
        width: 800,
        height: 480,
        todo: true,
      },
      caseStudy: {
        problem: [
          "During urgent or sensitive situations, young users need direct, calm access to trusted contacts, structured incident logging, and regular check-ins without navigating fragmented tools.",
        ],
        approach: [
          "Keep the stack lean and dependable with Python, Flask, SQLite, and vanilla JavaScript.",
          "Integrate the Gemini API to support responsive guidance alongside core reporting and check-in flows.",
          "Bring incident reports, SOS state, and mood check-ins into a single safety dashboard.",
        ],
        built: [
          "Structured incident reporting flow backed by Flask and SQLite.",
          "Emergency SOS flow connected to a user's trusted circle.",
          "Mood check-ins and a unified safety dashboard interface.",
        ],
        notes: [
          "Created for the IDS Child Safety Hackathon.",
        ],
        links: [
          {
            label: "Repository (TODO)",
            href: "#todo-safeecho-repo",
            todo: true,
            todoNote: "TODO: add GitHub repository URL for SafeEcho",
          },
          {
            label: "Live Demo (TODO)",
            href: "#todo-safeecho-demo",
            todo: true,
            todoNote: "TODO: add demo URL for SafeEcho",
          },
        ],
      },
    },
  ],

  skills: [
    {
      category: "Languages",
      items: ["Python", "Java", "C", "SQL", "JavaScript", "HTML", "CSS"],
    },
    {
      category: "Frontend",
      items: ["React", "Vite", "Tailwind CSS"],
    },
    {
      category: "Backend & Data",
      items: [
        "Flask",
        "FastAPI",
        "SQLAlchemy",
        "Supabase",
        "PostgreSQL",
        "Redis",
        "Celery",
        "FFmpeg",
      ],
    },
    {
      category: "Tools",
      items: ["Docker", "Git", "GitHub"],
    },
    {
      category: "AI / ML",
      items: ["Gemini", "RAG", "prompt design"],
    },
  ],

  certifications: [
    "MongoDB Associate Developer",
    "Machine Learning Specialist",
    "Data Modeling Associate",
    "Database Administrator",
    "Python Developer Associate",
  ],

  leadership: [
    "SIH team lead",
    "MSME Idea Hackathon 6.0 Round 3 for HiCET",
    "NexGen Hackathon 2026 (11–12 Feb)",
  ],
};

export function getLeadProject(): ProjectStory {
  const lead = gazetteData.projects.find(
    (p) => p.slug === gazetteData.leadProjectSlug
  );
  return lead ?? gazetteData.projects[0];
}

export function getSecondaryProjects(): ProjectStory[] {
  return gazetteData.projects.filter(
    (p) => p.slug !== gazetteData.leadProjectSlug
  );
}

export function getProjectBySlug(slug: string): ProjectStory | undefined {
  return gazetteData.projects.find((p) => p.slug === slug);
}
