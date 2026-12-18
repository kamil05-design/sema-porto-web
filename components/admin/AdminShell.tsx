"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  BookOpen,
  Briefcase,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Sparkles,
  UserCircle2,
  X,
} from "lucide-react";
import {
  ADMIN_SESSION_EVENT,
  AUTH_STORAGE_KEY,
  portfolioService,
} from "@/services/portfolioService";
import type { AdminSession } from "@/types/portfolio";

const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/profile", label: "Profil & CV", icon: UserCircle2 },
  { href: "/admin/experiences", label: "Pengalaman", icon: Briefcase },
  { href: "/admin/works", label: "Karya & Proyek", icon: FolderKanban },
  { href: "/admin/publications", label: "Publikasi Ilmiah", icon: BookOpen },
  { href: "/admin/achievements", label: "Prestasi & Sertifikat", icon: Award },
  { href: "/admin/skills", label: "Keahlian & Tools", icon: Sparkles },
];

function subscribeSession(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (!event.key || event.key === AUTH_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener(ADMIN_SESSION_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(ADMIN_SESSION_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerSession(): AdminSession | null | undefined {
  return undefined;
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const session = useSyncExternalStore<AdminSession | null | undefined>(
    subscribeSession,
    portfolioService.getSessionSnapshot,
    getServerSession
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (session === null) {
      router.replace("/admin/login");
    }
  }, [router, session]);

  const handleLogout = () => {
    portfolioService.logout();
    router.replace("/admin/login");
  };

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream px-4">
        <div className="card-editorial rounded-2xl px-6 py-5 text-center">
          <p className="font-serif text-lg font-semibold text-ink">
            Memeriksa sesi admin...
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Mohon tunggu sebentar.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-cream text-ink">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-ink/[0.06] bg-white p-5 lg:flex">
        <div>
          <Link
            href="/admin"
            className="block rounded-2xl bg-cream px-4 py-3.5 transition-colors hover:bg-sage-tint/60"
          >
            <span className="font-serif text-xl font-semibold text-ink">
              Sema Amalia
            </span>
            <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-wider text-sage-deep">
              Admin CMS • Fase 1
            </span>
          </Link>

          <nav aria-label="Navigasi Admin" className="mt-6 space-y-1">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-sage text-white shadow-sm"
                      : "text-ink-muted hover:bg-sage-tint hover:text-sage-deep"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-3 border-t border-ink/[0.06] pt-4">
          <Link
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-sage-tint px-3.5 py-2.5 text-xs font-semibold text-sage-deep transition-colors hover:bg-sage hover:text-white"
          >
            <span>Lihat Website Publik</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <div className="flex items-center justify-between rounded-xl bg-cream px-3 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-ink">
                {session.name}
              </p>
              <p className="truncate text-[11px] text-ink-muted">
                {session.email}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Keluar"
              aria-label="Keluar dari Admin"
              className="cursor-pointer rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-red-50 hover:text-red-700"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-ink/[0.06] bg-white/90 px-4 py-3 backdrop-blur-md lg:hidden">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu admin"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-cream text-ink hover:bg-sage-tint hover:text-sage-deep"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div>
              <p className="font-serif text-base font-semibold text-ink">
                Admin CMS
              </p>
              <p className="text-[11px] text-sage-deep">{session.name}</p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-sage-tint px-3.5 py-1.5 text-xs font-semibold text-sage-deep"
          >
            <span>Website</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen ? (
          <div
            className="fixed inset-0 z-50 flex bg-ink/50 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div
              className="flex h-full w-72 flex-col justify-between bg-white p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-semibold text-ink">
                    Sema Amalia
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Tutup menu"
                    className="cursor-pointer rounded-full p-1.5 text-ink-muted hover:bg-cream"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-6 space-y-1">
                  {ADMIN_NAV.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      item.href === "/admin"
                        ? pathname === "/admin"
                        : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                          isActive
                            ? "bg-sage text-white"
                            : "text-ink-muted hover:bg-sage-tint hover:text-sage-deep"
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-2 border-t border-ink/[0.06] pt-4">
                <Link
                  href="/"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-sage-tint px-4 py-2.5 text-xs font-semibold text-sage-deep"
                >
                  <span>Lihat Website Publik</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Keluar</span>
                </button>
              </div>
            </div>
          </div>
        ) : null}

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
