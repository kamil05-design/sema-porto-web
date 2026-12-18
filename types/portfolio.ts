export type WorkCategory =
  | "Konten & Media"
  | "Event & PR"
  | "Public Speaking / MC"
  | "Desain";

export type AchievementType = "Prestasi" | "Public Speaking";

export type SkillCategory = "competency" | "tool";

export interface Profile {
  id: string;
  display_name: string;
  headline: string;
  sub_headline: string;
  internship_status_text: string;
  is_open_for_internship: boolean;
  hero_quote: string;
  bio: string;
  university: string;
  location: string;
  avatar_url: string;
  cv_pdf_url: string;
  cv_file_name?: string;
  email: string;
  linkedin_url: string;
  instagram_url: string;
  tiktok_url: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period_label: string;
  description: string;
  highlights: string[];
  sort_order: number;
  is_published: boolean;
}

export interface Work {
  id: string;
  title: string;
  category: WorkCategory;
  summary: string;
  thumbnail_url: string;
  external_url: string | null;
  year: string;
  sort_order: number;
  is_featured: boolean;
  is_published: boolean;
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  role_badge: string;
  journal_name: string;
  accreditation: string;
  edition: string;
  article_url: string | null;
  sort_order: number;
  is_published: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  type: AchievementType;
  subtitle_or_theme: string;
  issuer: string;
  year: string;
  certificate_file_url: string | null;
  certificate_file_name?: string | null;
  sort_order: number;
  is_published: boolean;
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  sort_order: number;
}

export interface PortfolioData {
  profile: Profile;
  experiences: Experience[];
  works: Work[];
  publications: Publication[];
  achievements: Achievement[];
  skills: Skill[];
}

export interface AdminSession {
  email: string;
  name: string;
  loggedInAt: string;
}
