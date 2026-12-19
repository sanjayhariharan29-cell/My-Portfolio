export interface ProjectLink {
  label: string;
  href: string;
  /** True when the link is a placeholder pending the final URL */
  todo?: boolean;
  todoNote?: string;
}

export interface ProjectCaseStudy {
  problem: string[];
  approach: string[];
  built: string[];
  notes: string[];
  links: ProjectLink[];
}

export interface ProjectPlate {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** True when image is a placeholder editorial plate */
  todo?: boolean;
}

export interface ProjectStory {
  slug: string;
  editionLabel: string;
  kicker: string;
  headline: string;
  deck: string;
  byline: string;
  role: string;
  context: string;
  status: string;
  statusTodo?: string;
  summary: string;
  /** Paragraphs shown on the front page */
  frontBody: string[];
  pullQuote: string;
  stack: string[];
  plate: ProjectPlate;
  isLead?: boolean;
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface GazetteProfile {
  name: string;
  headlineRole: string;
  degree: string;
  institution: string;
  years: string;
  cgpa: string;
  location: string;
  seeking: string;
  positioning: string;
  email: string;
  githubUrl: string;
  githubLabel: string;
  linkedinUrl: string;
  linkedinLabel: string;
  resumePath: string;
  resumeTodo: string;
  portraitPath: string;
  portraitAlt: string;
  portraitCaption: string;
}

export interface GazetteEdition {
  title: string;
  editionLabel: string;
  motto: string;
  volumeIssue: string;
  location: string;
  dateLabel: string;
  priceLabel: string;
  siteUrl: string;
}

export interface GazetteData {
  edition: GazetteEdition;
  profile: GazetteProfile;
  experience: ExperienceItem[];
  leadProjectSlug: string;
  projects: ProjectStory[];
  skills: SkillGroup[];
  certifications: string[];
  leadership: string[];
}
