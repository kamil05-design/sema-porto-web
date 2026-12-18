"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Award,
  Eye,
  EyeOff,
  FileCheck2,
  Mic2,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  AdminPageHeader,
  AdminToast,
  inputClass,
  labelClass,
  type FeedbackState,
} from "@/components/admin/AdminUi";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import {
  createId,
  portfolioService,
  readFileAsDataUrl,
} from "@/services/portfolioService";
import type { Achievement, AchievementType } from "@/types/portfolio";

interface AchievementFormState {
  id: string | null;
  title: string;
  type: AchievementType;
  subtitle_or_theme: string;
  issuer: string;
  year: string;
  certificate_file_url: string;
  certificate_file_name: string;
  is_published: boolean;
}

const EMPTY_FORM: AchievementFormState = {
  id: null,
  title: "",
  type: "Prestasi",
  subtitle_or_theme: "",
  issuer: "",
  year: "2026",
  certificate_file_url: "",
  certificate_file_name: "",
  is_published: true,
};

export default function AdminAchievementsPage() {
  const { data, refresh } = usePortfolioData();
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<AchievementFormState>(EMPTY_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setFormOpen(true);
  };

  const openEdit = (ach: Achievement) => {
    setForm({
      id: ach.id,
      title: ach.title,
      type: ach.type,
      subtitle_or_theme: ach.subtitle_or_theme,
      issuer: ach.issuer,
      year: ach.year,
      certificate_file_url: ach.certificate_file_url ?? "",
      certificate_file_name: ach.certificate_file_name ?? "",
      is_published: ach.is_published,
    });
    setFormOpen(true);
  };

  const handleCertUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file, 1.5);
      setForm((prev) => ({
        ...prev,
        certificate_file_url: dataUrl,
        certificate_file_name: file.name,
      }));
    } catch (err) {
      setFeedback({
        type: "error",
        message:
          err instanceof Error ? err.message : "Gagal mengunggah sertifikat.",
      });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const existing = data.achievements.find((item) => item.id === form.id);
    const payload: Achievement = {
      id: form.id ?? createId("ach"),
      title: form.title.trim(),
      type: form.type,
      subtitle_or_theme: form.subtitle_or_theme.trim(),
      issuer: form.issuer.trim(),
      year: form.year.trim() || "2026",
      certificate_file_url: form.certificate_file_url.trim() || null,
      certificate_file_name: form.certificate_file_name.trim() || null,
      sort_order: existing
        ? existing.sort_order
        : data.achievements.length + 1,
      is_published: form.is_published,
    };

    try {
      await portfolioService.saveAchievement(payload);
      await refresh();
      setFormOpen(false);
      setFeedback({
        type: "success",
        message: form.id
          ? "Item prestasi/pembicara berhasil diperbarui."
          : "Item baru berhasil ditambahkan.",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err instanceof Error ? err.message : "Gagal menyimpan data.",
      });
    }
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= data.achievements.length) return;
    const ids = data.achievements.map((item) => item.id);
    [ids[index], ids[target]] = [ids[target], ids[index]];
    await portfolioService.reorderAchievements(ids);
    await refresh();
  };

  const handleTogglePublish = async (ach: Achievement) => {
    await portfolioService.saveAchievement({
      ...ach,
      is_published: !ach.is_published,
    });
    await refresh();
  };

  const handleDelete = async (id: string) => {
    await portfolioService.deleteAchievement(id);
    await refresh();
    setConfirmDeleteId(null);
    setFeedback({
      type: "success",
      message: "Item prestasi berhasil dihapus.",
    });
  };

  return (
    <AdminShell>
      <AdminPageHeader
        title="Kelola Prestasi, Pembicara & Sertifikat"
        description="Jika file sertifikat (gambar/PDF) diunggah pada suatu item, tombol Lihat Sertifikat akan muncul otomatis di halaman publik."
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sage px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-deep"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Item</span>
          </button>
        }
      />

      <AdminToast feedback={feedback} onDismiss={() => setFeedback(null)} />

      {formOpen ? (
        <div className="card-editorial mb-7 rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-ink/[0.06] pb-4">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {form.id ? "Edit Prestasi / Pembicara" : "Tambah Item Baru"}
            </h2>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              aria-label="Tutup form"
              className="cursor-pointer rounded-full p-1.5 text-ink-muted hover:bg-cream"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleSave} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label htmlFor="ach-title" className={labelClass}>
                  Judul Prestasi / Kegiatan Pembicara
                </label>
                <input
                  id="ach-title"
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, title: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ach-type" className={labelClass}>
                  Kategori
                </label>
                <select
                  id="ach-type"
                  value={form.type}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      type: e.target.value as AchievementType,
                    }))
                  }
                  className={inputClass}
                >
                  <option value="Prestasi">Prestasi</option>
                  <option value="Public Speaking">Public Speaking</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ach-issuer" className={labelClass}>
                  Penyelenggara / Institusi
                </label>
                <input
                  id="ach-issuer"
                  type="text"
                  required
                  value={form.issuer}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, issuer: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="ach-year" className={labelClass}>
                  Tahun
                </label>
                <input
                  id="ach-year"
                  type="text"
                  required
                  value={form.year}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, year: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="ach-theme" className={labelClass}>
                Subjudul / Tema Materi
              </label>
              <input
                id="ach-theme"
                type="text"
                value={form.subtitle_or_theme}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    subtitle_or_theme: e.target.value,
                  }))
                }
                placeholder='Contoh: "Your Future, Your Move: Ambil Kendali, Tentukan Arah, Wujudkan Mimpi"'
                className={inputClass}
              />
            </div>

            {/* Upload Sertifikat */}
            <div className="rounded-2xl bg-cream p-4">
              <p className={labelClass}>
                File Sertifikat (Gambar / PDF — Opsional)
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-sage px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sage-deep">
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unggah Sertifikat</span>
                  <input
                    type="file"
                    accept="image/*,application/pdf,.pdf"
                    onChange={(e) => void handleCertUpload(e)}
                    className="hidden"
                  />
                </label>

                {form.certificate_file_url ? (
                  <>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-tint px-3 py-1 text-xs font-semibold text-sage-deep">
                      <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {form.certificate_file_name || "Sertifikat terlampir"}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          certificate_file_url: "",
                          certificate_file_name: "",
                        }))
                      }
                      className="cursor-pointer text-xs font-semibold text-red-700 hover:underline"
                    >
                      Hapus Sertifikat
                    </button>
                  </>
                ) : (
                  <span className="text-xs text-ink-muted">
                    Belum ada file sertifikat. Tombol &ldquo;Lihat Sertifikat&rdquo; tersembunyi di halaman publik.
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-ink">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      is_published: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-sage"
                />
                <span>Tampilkan di website publik</span>
              </label>

              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="cursor-pointer rounded-full bg-cream-soft px-5 py-2.5 text-xs font-semibold text-ink hover:bg-sage-tint"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-sage px-5 py-2.5 text-xs font-semibold text-white hover:bg-sage-deep"
                >
                  Simpan Item
                </button>
              </div>
            </div>
          </form>
        </div>
      ) : null}

      <div className="space-y-4">
        {data.achievements.map((ach, index) => {
          const Icon = ach.type === "Public Speaking" ? Mic2 : Award;
          return (
            <div
              key={ach.id}
              className="card-editorial flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-start"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-sage-tint px-3 py-0.5 text-xs font-semibold text-sage-deep">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {ach.type}
                  </span>
                  <span className="text-xs font-medium text-ink-muted">
                    {ach.year}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      ach.is_published
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-cream-soft text-ink-muted"
                    }`}
                  >
                    {ach.is_published ? "Tampil" : "Draft"}
                  </span>
                  {ach.certificate_file_url ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-sage-tint px-2.5 py-0.5 text-[11px] font-semibold text-sage-deep">
                      <FileCheck2 className="h-3 w-3" aria-hidden="true" />
                      Sertifikat Tersedia
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-2.5 font-serif text-lg font-semibold text-ink">
                  {ach.title}
                </h3>
                {ach.subtitle_or_theme ? (
                  <p className="mt-1 text-sm italic text-ink-muted">
                    {ach.subtitle_or_theme}
                  </p>
                ) : null}
                <p className="mt-1.5 text-xs font-semibold text-sage-deep">
                  {ach.issuer}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => void handleMove(index, -1)}
                  aria-label={`Naikkan ${ach.title}`}
                  className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-sage-tint hover:text-sage-deep disabled:opacity-40"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={index === data.achievements.length - 1}
                  onClick={() => void handleMove(index, 1)}
                  aria-label={`Turunkan ${ach.title}`}
                  className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-sage-tint hover:text-sage-deep disabled:opacity-40"
                >
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleTogglePublish(ach)}
                  aria-label={ach.is_published ? "Jadikan Draft" : "Tampilkan"}
                  className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-sage-tint hover:text-sage-deep"
                >
                  {ach.is_published ? (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(ach)}
                  aria-label={`Edit ${ach.title}`}
                  className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-sage-tint hover:text-sage-deep"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                </button>

                {confirmDeleteId === ach.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => void handleDelete(ach.id)}
                      className="cursor-pointer rounded-xl bg-red-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                    >
                      Hapus
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="cursor-pointer rounded-xl bg-cream-soft px-2.5 py-1.5 text-xs font-semibold text-ink"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(ach.id)}
                    aria-label={`Hapus ${ach.title}`}
                    className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </AdminShell>
  );
}
