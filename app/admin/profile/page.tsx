"use client";

import { useState } from "react";
import Image from "next/image";
import { FileText, RotateCcw, Save, Upload } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  AdminPageHeader,
  AdminToast,
  inputClass,
  labelClass,
  type FeedbackState,
} from "@/components/admin/AdminUi";
import { INITIAL_PORTFOLIO_DATA } from "@/data/mockPortfolio";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import {
  portfolioService,
  readFileAsDataUrl,
} from "@/services/portfolioService";
import type { Profile } from "@/types/portfolio";

export default function AdminProfilePage() {
  const { data, refresh } = usePortfolioData();
  const [draft, setDraft] = useState<Partial<Profile>>({});
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [saving, setSaving] = useState(false);

  const form: Profile = { ...data.profile, ...draft };

  const patchForm = (patch: Partial<Profile>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  };

  const handleAvatarUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file, 1.2);
      patchForm({ avatar_url: dataUrl });
      setFeedback({
        type: "success",
        message: "Foto profil siap disimpan. Klik Simpan Perubahan.",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err instanceof Error ? err.message : "Gagal mengunggah foto.",
      });
    }
  };

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file, 2.0);
      patchForm({
        cv_pdf_url: dataUrl,
        cv_file_name: file.name,
      });
      setFeedback({
        type: "success",
        message: `File CV "${file.name}" dimuat. Klik Simpan Perubahan untuk menerapkan.`,
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err instanceof Error ? err.message : "Gagal mengunggah file CV.",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      await portfolioService.updateProfile(form);
      await refresh();
      setDraft({});
      setFeedback({
        type: "success",
        message: "Profil dan dokumen CV berhasil diperbarui.",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err instanceof Error ? err.message : "Gagal menyimpan profil.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell>
      <AdminPageHeader
        title="Profil, Bio & Dokumen CV"
        description="Atur identitas utama, status magang, foto profil, tautan media sosial, dan file CV PDF."
      />

      <AdminToast feedback={feedback} onDismiss={() => setFeedback(null)} />

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Identitas & Status Magang */}
        <div className="card-editorial rounded-2xl p-6">
          <h2 className="font-serif text-xl font-semibold text-ink">
            Identitas & Status Magang
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="display_name" className={labelClass}>
                Nama Tampilan (Navbar & Footer)
              </label>
              <input
                id="display_name"
                type="text"
                required
                value={form.display_name}
                onChange={(e) => patchForm({ display_name: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="headline" className={labelClass}>
                Headline Hero
              </label>
              <input
                id="headline"
                type="text"
                required
                value={form.headline}
                onChange={(e) => patchForm({ headline: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="sub_headline" className={labelClass}>
                Sub-Headline / Tagline
              </label>
              <input
                id="sub_headline"
                type="text"
                required
                value={form.sub_headline}
                onChange={(e) => patchForm({ sub_headline: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="university" className={labelClass}>
                Pendidikan / Universitas
              </label>
              <input
                id="university"
                type="text"
                required
                value={form.university}
                onChange={(e) => patchForm({ university: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="location" className={labelClass}>
                Domisili
              </label>
              <input
                id="location"
                type="text"
                required
                value={form.location}
                onChange={(e) => patchForm({ location: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          {/* Toggle Status Magang */}
          <div className="mt-5 rounded-2xl bg-cream p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-ink">
                  Tampilkan Status Terbuka untuk Magang
                </p>
                <p className="text-xs text-ink-muted">
                  Mengaktifkan pill indikator hijau pada bagian atas Hero section.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={form.is_open_for_internship}
                onClick={() =>
                  patchForm({
                    is_open_for_internship: !form.is_open_for_internship,
                  })
                }
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                  form.is_open_for_internship ? "bg-sage" : "bg-ink/20"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                    form.is_open_for_internship
                      ? "translate-x-6"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="mt-3">
              <label htmlFor="internship_status_text" className={labelClass}>
                Teks Status Magang
              </label>
              <input
                id="internship_status_text"
                type="text"
                value={form.internship_status_text}
                onChange={(e) =>
                  patchForm({ internship_status_text: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="hero_quote" className={labelClass}>
                Ringkasan Singkat Hero (Kutipan Pembuka)
              </label>
              <textarea
                id="hero_quote"
                rows={3}
                value={form.hero_quote}
                onChange={(e) => patchForm({ hero_quote: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="bio" className={labelClass}>
                Narasi Tentang Saya (Section Tentang)
              </label>
              <textarea
                id="bio"
                rows={4}
                value={form.bio}
                onChange={(e) => patchForm({ bio: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Foto Profil & CV PDF */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="card-editorial rounded-2xl p-6">
            <h2 className="font-serif text-xl font-semibold text-ink">
              Foto Profil
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              Disarankan format WebP/JPG rasio 4:5 (maks. 1.2 MB pada Fase 1).
            </p>

            <div className="mt-4 flex items-center gap-4">
              <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-2xl bg-cream-soft">
                <Image
                  src={form.avatar_url || "/images/sema-profile.webp"}
                  alt="Pratinjau foto profil"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-sage-tint px-4 py-2 text-xs font-semibold text-sage-deep transition-colors hover:bg-sage hover:text-white">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unggah Foto</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => void handleAvatarUpload(e)}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() =>
                    patchForm({
                      avatar_url: INITIAL_PORTFOLIO_DATA.profile.avatar_url,
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-cream-soft px-3.5 py-2 text-xs font-semibold text-ink-muted hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Default</span>
                </button>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="avatar_url" className={labelClass}>
                Atau URL Foto Profil
              </label>
              <input
                id="avatar_url"
                type="text"
                value={form.avatar_url}
                onChange={(e) => patchForm({ avatar_url: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div className="card-editorial rounded-2xl p-6">
            <h2 className="font-serif text-xl font-semibold text-ink">
              Dokumen CV (PDF)
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              File ini dibuka langsung oleh HRD/rekruter melalui tombol Lihat CV.
            </p>

            <div className="mt-4 rounded-2xl bg-cream p-4">
              <div className="flex items-center gap-2.5">
                <FileText
                  className="h-5 w-5 shrink-0 text-sage-deep"
                  aria-hidden="true"
                />
                <span className="truncate text-sm font-semibold text-ink">
                  {form.cv_file_name || form.cv_pdf_url}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-sage px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sage-deep">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unggah CV PDF Baru</span>
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={(e) => void handleCvUpload(e)}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={() =>
                    patchForm({
                      cv_pdf_url: INITIAL_PORTFOLIO_DATA.profile.cv_pdf_url,
                      cv_file_name: INITIAL_PORTFOLIO_DATA.profile.cv_file_name,
                    })
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-ink-muted hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Default</span>
                </button>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="cv_pdf_url" className={labelClass}>
                Path / URL PDF CV
              </label>
              <input
                id="cv_pdf_url"
                type="text"
                value={
                  form.cv_pdf_url.startsWith("data:")
                    ? "(File PDF terunggah lokal)"
                    : form.cv_pdf_url
                }
                onChange={(e) =>
                  patchForm({
                    cv_pdf_url: e.target.value,
                    cv_file_name: undefined,
                  })
                }
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Tautan Kontak & Media Sosial */}
        <div className="card-editorial rounded-2xl p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-serif text-xl font-semibold text-ink">
              Tautan Kontak & Media Sosial
            </h2>
            <span className="rounded-full bg-sage-tint px-3 py-1 text-[11px] font-semibold text-sage-deep">
              Privasi: Nomor HP & WhatsApp hanya ada di dalam PDF CV
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className={labelClass}>
                Email Resmi
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => patchForm({ email: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="linkedin_url" className={labelClass}>
                URL LinkedIn
              </label>
              <input
                id="linkedin_url"
                type="url"
                value={form.linkedin_url}
                onChange={(e) => patchForm({ linkedin_url: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="instagram_url" className={labelClass}>
                URL Instagram
              </label>
              <input
                id="instagram_url"
                type="url"
                value={form.instagram_url}
                onChange={(e) => patchForm({ instagram_url: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="tiktok_url" className={labelClass}>
                URL TikTok
              </label>
              <input
                id="tiktok_url"
                type="url"
                value={form.tiktok_url}
                onChange={(e) => patchForm({ tiktok_url: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-deep disabled:opacity-60"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>{saving ? "Menyimpan..." : "Simpan Perubahan Profil"}</span>
          </button>
        </div>
      </form>
    </AdminShell>
  );
}
