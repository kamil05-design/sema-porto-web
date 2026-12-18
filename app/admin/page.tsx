"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  ExternalLink,
  FileText,
  FolderKanban,
  RotateCcw,
  Sparkles,
  UserCircle2,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  AdminPageHeader,
  AdminToast,
  type FeedbackState,
} from "@/components/admin/AdminUi";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import { portfolioService } from "@/services/portfolioService";

export default function AdminDashboardPage() {
  const { data, refresh } = usePortfolioData();
  const [confirmReset, setConfirmReset] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const publishedExp = data.experiences.filter((e) => e.is_published).length;
  const publishedWorks = data.works.filter((w) => w.is_published).length;
  const publishedPubs = data.publications.filter((p) => p.is_published).length;
  const publishedAch = data.achievements.filter((a) => a.is_published).length;

  const summaryCards = [
    {
      label: "Pengalaman Aktif",
      active: publishedExp,
      total: data.experiences.length,
      href: "/admin/experiences",
      icon: Briefcase,
    },
    {
      label: "Karya & Proyek",
      active: publishedWorks,
      total: data.works.length,
      href: "/admin/works",
      icon: FolderKanban,
    },
    {
      label: "Publikasi Ilmiah",
      active: publishedPubs,
      total: data.publications.length,
      href: "/admin/publications",
      icon: BookOpen,
    },
    {
      label: "Prestasi & Sertifikat",
      active: publishedAch,
      total: data.achievements.length,
      href: "/admin/achievements",
      icon: Award,
    },
  ];

  const handleReset = async () => {
    await portfolioService.resetToMockData();
    await refresh();
    setConfirmReset(false);
    setFeedback({
      type: "success",
      message: "Seluruh data portofolio berhasil dikembalikan ke data awal Fase 1.",
    });
  };

  return (
    <AdminShell>
      <AdminPageHeader
        title="Dashboard Portofolio"
        description="Ringkasan konten yang tampil di halaman publik serta pintasan pengelolaan CMS."
        action={
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-sage px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-deep"
          >
            <span>Lihat Website Publik</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <AdminToast feedback={feedback} onDismiss={() => setFeedback(null)} />

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="card-editorial card-editorial-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sage-tint text-sage-deep">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <ArrowRight
                  className="h-4 w-4 text-ink-muted"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4">
                <p className="text-xs font-semibold text-ink-muted">
                  {card.label}
                </p>
                <p className="mt-1 font-serif text-3xl font-semibold text-ink">
                  {card.active}
                  <span className="ml-1.5 font-sans text-xs font-medium text-ink-muted">
                    / {card.total} item
                  </span>
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* CV & Internship Status */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-editorial rounded-2xl p-6 lg:col-span-7">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage-tint text-sage-deep">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-semibold text-ink">
                  Status File CV Aktif
                </h2>
                <p className="text-xs text-ink-muted">
                  Dokumen yang dibuka saat tombol &ldquo;Lihat CV&rdquo; diklik publik.
                </p>
              </div>
            </div>
            <span className="rounded-full bg-sage-tint px-3 py-1 text-xs font-semibold text-sage-deep">
              Aktif
            </span>
          </div>

          <div className="mt-5 rounded-2xl bg-cream p-4">
            <p className="text-xs font-semibold text-ink-muted">Nama / Lokasi File</p>
            <p className="mt-1 truncate text-sm font-semibold text-ink">
              {data.profile.cv_file_name || data.profile.cv_pdf_url}
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <a
                href={data.profile.cv_pdf_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-ink shadow-xs transition-colors hover:bg-sage-tint hover:text-sage-deep"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pratinjau CV</span>
              </a>
              <Link
                href="/admin/profile"
                className="inline-flex items-center gap-1.5 rounded-full bg-sage px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-sage-deep"
              >
                <span>Ganti / Unggah CV Baru</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="card-editorial flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
          <div>
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage-tint text-sage-deep">
                <UserCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-semibold text-ink">
                  Status Ketersediaan Magang
                </h2>
                <p className="text-xs text-ink-muted">
                  Tampil sebagai pill indikator di Hero section.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-cream p-4">
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                  data.profile.is_open_for_internship
                    ? "bg-sage-tint text-sage-deep"
                    : "bg-cream-soft text-ink-muted"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    data.profile.is_open_for_internship
                      ? "bg-sage"
                      : "bg-ink-muted"
                  }`}
                />
                {data.profile.is_open_for_internship
                  ? "Status Magang Aktif"
                  : "Status Magang Nonaktif"}
              </span>
              <p className="mt-2.5 text-sm font-medium text-ink">
                {data.profile.internship_status_text}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
            <Link
              href="/admin/profile"
              className="text-xs font-semibold text-sage-deep hover:underline"
            >
              Ubah Profil & Status &rarr;
            </Link>
            <Link
              href="/admin/skills"
              className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted hover:text-sage-deep"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{data.skills.length} Keahlian & Tools</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Phase 1 Local Storage Info & Reset */}
      <div className="card-editorial mt-6 flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-sage-deep">
            Mode Penyimpanan Fase 1 (UI/UX First)
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Perubahan disimpan langsung di browser melalui{" "}
            <code className="rounded bg-cream-soft px-1.5 py-0.5 text-xs text-ink">
              services/portfolioService.ts
            </code>{" "}
            dan langsung terlihat di halaman publik.
          </p>
        </div>

        <div className="shrink-0">
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void handleReset()}
                className="cursor-pointer rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
              >
                Ya, Reset Data
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="cursor-pointer rounded-full bg-cream-soft px-4 py-2 text-xs font-semibold text-ink hover:bg-sage-tint"
              >
                Batal
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-cream-soft px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-sage-tint hover:text-sage-deep"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset ke Data Awal</span>
            </button>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
