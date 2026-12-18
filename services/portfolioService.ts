import { INITIAL_PORTFOLIO_DATA } from "@/data/mockPortfolio";
import type {
  Achievement,
  AdminSession,
  Experience,
  PortfolioData,
  Profile,
  Publication,
  Skill,
  Work,
} from "@/types/portfolio";

export const STORAGE_KEY = "sema_portfolio_data_v1";
export const AUTH_STORAGE_KEY = "sema_admin_session_v1";
export const PORTFOLIO_UPDATED_EVENT = "sema-portfolio-updated";
export const ADMIN_SESSION_EVENT = "sema-admin-session-updated";

export const DEMO_ADMIN_CREDENTIALS = {
  email: "semaamalia16@gmail.com",
  password: "sema2026",
  name: "Sema Amalia",
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function cloneInitialData(): PortfolioData {
  return structuredClone(INITIAL_PORTFOLIO_DATA);
}

function notifyPortfolioUpdated(): void {
  if (isBrowser()) {
    window.dispatchEvent(new CustomEvent(PORTFOLIO_UPDATED_EVENT));
  }
}

function notifySessionUpdated(): void {
  if (isBrowser()) {
    window.dispatchEvent(new CustomEvent(ADMIN_SESSION_EVENT));
  }
}

let cachedPortfolioRaw: string | null | undefined;
let cachedPortfolioSnapshot: PortfolioData = INITIAL_PORTFOLIO_DATA;

let cachedSessionRaw: string | null | undefined;
let cachedSessionSnapshot: AdminSession | null = null;

function readStoredData(): PortfolioData {
  if (!isBrowser()) {
    return cloneInitialData();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return cloneInitialData();
    }
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    const defaults = cloneInitialData();
    return {
      profile: { ...defaults.profile, ...(parsed.profile ?? {}) },
      experiences: Array.isArray(parsed.experiences)
        ? parsed.experiences
        : defaults.experiences,
      works: Array.isArray(parsed.works) ? parsed.works : defaults.works,
      publications: Array.isArray(parsed.publications)
        ? parsed.publications
        : defaults.publications,
      achievements: Array.isArray(parsed.achievements)
        ? parsed.achievements
        : defaults.achievements,
      skills: Array.isArray(parsed.skills) ? parsed.skills : defaults.skills,
    };
  } catch {
    return cloneInitialData();
  }
}

function writeStoredData(data: PortfolioData): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    notifyPortfolioUpdated();
  } catch (error) {
    if (
      error instanceof DOMException &&
      (error.name === "QuotaExceededError" || error.code === 22)
    ) {
      throw new Error(
        "Penyimpanan browser penuh. Gunakan file dengan ukuran lebih kecil (disarankan < 1 MB) atau masukkan URL file."
      );
    }
    throw new Error("Gagal menyimpan perubahan ke penyimpanan lokal browser.");
  }
}

function sortByOrder<T extends { sort_order: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.sort_order - b.sort_order);
}

function normalizePortfolioData(data: PortfolioData): PortfolioData {
  return {
    profile: data.profile,
    experiences: sortByOrder(data.experiences),
    works: sortByOrder(data.works),
    publications: sortByOrder(data.publications),
    achievements: sortByOrder(data.achievements),
    skills: sortByOrder(data.skills),
  };
}

/**
 * Service layer Fase 1 (localStorage + mockPortfolio.ts).
 * Pada Fase 2, fungsi-fungsi di bawah tinggal diarahkan ke Supabase PostgreSQL,
 * Supabase Auth, dan Supabase Storage tanpa mengubah komponen UI.
 */
export const portfolioService = {
  getPortfolioSnapshot(): PortfolioData {
    if (!isBrowser()) {
      return INITIAL_PORTFOLIO_DATA;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedPortfolioRaw) {
      return cachedPortfolioSnapshot;
    }
    cachedPortfolioRaw = raw;
    cachedPortfolioSnapshot = normalizePortfolioData(readStoredData());
    return cachedPortfolioSnapshot;
  },

  async getPortfolioData(): Promise<PortfolioData> {
    return normalizePortfolioData(readStoredData());
  },

  async resetToMockData(): Promise<PortfolioData> {
    const fresh = cloneInitialData();
    writeStoredData(fresh);
    return fresh;
  },

  async getProfile(): Promise<Profile> {
    return readStoredData().profile;
  },

  async updateProfile(patch: Partial<Profile>): Promise<Profile> {
    const data = readStoredData();
    const updatedProfile: Profile = {
      ...data.profile,
      ...patch,
    };
    writeStoredData({ ...data, profile: updatedProfile });
    return updatedProfile;
  },

  async getExperiences(): Promise<Experience[]> {
    return sortByOrder(readStoredData().experiences);
  },

  async saveExperience(item: Experience): Promise<Experience[]> {
    const data = readStoredData();
    const exists = data.experiences.some((exp) => exp.id === item.id);
    const next = exists
      ? data.experiences.map((exp) => (exp.id === item.id ? item : exp))
      : [...data.experiences, item];
    const sorted = sortByOrder(next).map((exp, idx) => ({
      ...exp,
      sort_order: idx + 1,
    }));
    writeStoredData({ ...data, experiences: sorted });
    return sorted;
  },

  async deleteExperience(id: string): Promise<Experience[]> {
    const data = readStoredData();
    const next = sortByOrder(
      data.experiences.filter((exp) => exp.id !== id)
    ).map((exp, idx) => ({ ...exp, sort_order: idx + 1 }));
    writeStoredData({ ...data, experiences: next });
    return next;
  },

  async reorderExperiences(orderedIds: string[]): Promise<Experience[]> {
    const data = readStoredData();
    const map = new Map(data.experiences.map((item) => [item.id, item]));
    const reordered: Experience[] = orderedIds
      .map((id, idx) => {
        const found = map.get(id);
        return found ? { ...found, sort_order: idx + 1 } : null;
      })
      .filter((item): item is Experience => item !== null);
    writeStoredData({ ...data, experiences: reordered });
    return reordered;
  },

  async getWorks(): Promise<Work[]> {
    return sortByOrder(readStoredData().works);
  },

  async saveWork(item: Work): Promise<Work[]> {
    const data = readStoredData();
    const exists = data.works.some((w) => w.id === item.id);
    const next = exists
      ? data.works.map((w) => (w.id === item.id ? item : w))
      : [...data.works, item];
    const sorted = sortByOrder(next).map((w, idx) => ({
      ...w,
      sort_order: idx + 1,
    }));
    writeStoredData({ ...data, works: sorted });
    return sorted;
  },

  async deleteWork(id: string): Promise<Work[]> {
    const data = readStoredData();
    const next = sortByOrder(data.works.filter((w) => w.id !== id)).map(
      (w, idx) => ({ ...w, sort_order: idx + 1 })
    );
    writeStoredData({ ...data, works: next });
    return next;
  },

  async reorderWorks(orderedIds: string[]): Promise<Work[]> {
    const data = readStoredData();
    const map = new Map(data.works.map((item) => [item.id, item]));
    const reordered: Work[] = orderedIds
      .map((id, idx) => {
        const found = map.get(id);
        return found ? { ...found, sort_order: idx + 1 } : null;
      })
      .filter((item): item is Work => item !== null);
    writeStoredData({ ...data, works: reordered });
    return reordered;
  },

  async getPublications(): Promise<Publication[]> {
    return sortByOrder(readStoredData().publications);
  },

  async savePublication(item: Publication): Promise<Publication[]> {
    const data = readStoredData();
    const exists = data.publications.some((p) => p.id === item.id);
    const next = exists
      ? data.publications.map((p) => (p.id === item.id ? item : p))
      : [...data.publications, item];
    const sorted = sortByOrder(next).map((p, idx) => ({
      ...p,
      sort_order: idx + 1,
    }));
    writeStoredData({ ...data, publications: sorted });
    return sorted;
  },

  async deletePublication(id: string): Promise<Publication[]> {
    const data = readStoredData();
    const next = sortByOrder(
      data.publications.filter((p) => p.id !== id)
    ).map((p, idx) => ({ ...p, sort_order: idx + 1 }));
    writeStoredData({ ...data, publications: next });
    return next;
  },

  async reorderPublications(orderedIds: string[]): Promise<Publication[]> {
    const data = readStoredData();
    const map = new Map(data.publications.map((item) => [item.id, item]));
    const reordered: Publication[] = orderedIds
      .map((id, idx) => {
        const found = map.get(id);
        return found ? { ...found, sort_order: idx + 1 } : null;
      })
      .filter((item): item is Publication => item !== null);
    writeStoredData({ ...data, publications: reordered });
    return reordered;
  },

  async getAchievements(): Promise<Achievement[]> {
    return sortByOrder(readStoredData().achievements);
  },

  async saveAchievement(item: Achievement): Promise<Achievement[]> {
    const data = readStoredData();
    const exists = data.achievements.some((a) => a.id === item.id);
    const next = exists
      ? data.achievements.map((a) => (a.id === item.id ? item : a))
      : [...data.achievements, item];
    const sorted = sortByOrder(next).map((a, idx) => ({
      ...a,
      sort_order: idx + 1,
    }));
    writeStoredData({ ...data, achievements: sorted });
    return sorted;
  },

  async deleteAchievement(id: string): Promise<Achievement[]> {
    const data = readStoredData();
    const next = sortByOrder(
      data.achievements.filter((a) => a.id !== id)
    ).map((a, idx) => ({ ...a, sort_order: idx + 1 }));
    writeStoredData({ ...data, achievements: next });
    return next;
  },

  async reorderAchievements(orderedIds: string[]): Promise<Achievement[]> {
    const data = readStoredData();
    const map = new Map(data.achievements.map((item) => [item.id, item]));
    const reordered: Achievement[] = orderedIds
      .map((id, idx) => {
        const found = map.get(id);
        return found ? { ...found, sort_order: idx + 1 } : null;
      })
      .filter((item): item is Achievement => item !== null);
    writeStoredData({ ...data, achievements: reordered });
    return reordered;
  },

  async getSkills(): Promise<Skill[]> {
    return sortByOrder(readStoredData().skills);
  },

  async saveSkill(item: Skill): Promise<Skill[]> {
    const data = readStoredData();
    const exists = data.skills.some((s) => s.id === item.id);
    const next = exists
      ? data.skills.map((s) => (s.id === item.id ? item : s))
      : [...data.skills, item];
    writeStoredData({ ...data, skills: sortByOrder(next) });
    return sortByOrder(next);
  },

  async deleteSkill(id: string): Promise<Skill[]> {
    const data = readStoredData();
    const next = data.skills.filter((s) => s.id !== id);
    writeStoredData({ ...data, skills: next });
    return sortByOrder(next);
  },

  async reorderSkills(
    category: "competency" | "tool",
    orderedIds: string[]
  ): Promise<Skill[]> {
    const data = readStoredData();
    const others = data.skills.filter((s) => s.category !== category);
    const map = new Map(
      data.skills.filter((s) => s.category === category).map((s) => [s.id, s])
    );
    const reordered = orderedIds
      .map((id, idx) => {
        const found = map.get(id);
        return found ? { ...found, sort_order: idx + 1 } : null;
      })
      .filter((item): item is Skill => item !== null);
    const combined = [...others, ...reordered];
    writeStoredData({ ...data, skills: combined });
    return sortByOrder(combined);
  },

  // --- Admin Auth Simulation (Phase 1) ---
  getSessionSnapshot(): AdminSession | null {
    if (!isBrowser()) return null;
    try {
      const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
      if (raw === cachedSessionRaw) {
        return cachedSessionSnapshot;
      }
      cachedSessionRaw = raw;
      cachedSessionSnapshot = raw ? (JSON.parse(raw) as AdminSession) : null;
      return cachedSessionSnapshot;
    } catch {
      cachedSessionRaw = null;
      cachedSessionSnapshot = null;
      return null;
    }
  },

  getSession(): AdminSession | null {
    return portfolioService.getSessionSnapshot();
  },

  async login(
    email: string,
    password: string
  ): Promise<{ ok: boolean; session?: AdminSession; error?: string }> {
    const normalizedEmail = email.trim().toLowerCase();
    if (
      normalizedEmail === DEMO_ADMIN_CREDENTIALS.email.toLowerCase() &&
      password === DEMO_ADMIN_CREDENTIALS.password
    ) {
      const session: AdminSession = {
        email: DEMO_ADMIN_CREDENTIALS.email,
        name: DEMO_ADMIN_CREDENTIALS.name,
        loggedInAt: new Date().toISOString(),
      };
      if (isBrowser()) {
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
        notifySessionUpdated();
      }
      return { ok: true, session };
    }
    return {
      ok: false,
      error: "Email atau kata sandi tidak sesuai. Gunakan akun demo Fase 1.",
    };
  },

  logout(): void {
    if (!isBrowser()) return;
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    notifySessionUpdated();
  },
};

export function readFileAsDataUrl(file: File, maxMb = 1.5): Promise<string> {
  return new Promise((resolve, reject) => {
    const maxBytes = maxMb * 1024 * 1024;
    if (file.size > maxBytes) {
      reject(
        new Error(
          `Ukuran file terlalu besar (${(file.size / (1024 * 1024)).toFixed(2)} MB). Pada mode pratinjau Fase 1, batas unggah lokal adalah ${maxMb} MB.`
        )
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Gagal membaca file yang dipilih."));
    reader.readAsDataURL(file);
  });
}

export function createId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}`;
}
