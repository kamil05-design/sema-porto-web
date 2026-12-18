"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Sparkles,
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
import { WORK_CATEGORIES } from "@/data/mockPortfolio";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import {
  createId,
  portfolioService,
  readFileAsDataUrl,
} from "@/services/portfolioService";
import type { Work, WorkCategory } from "@/types/portfolio";

interface WorkFormState {
  id: string | null;
  title: string;
  category: WorkCategory;
  summary: string;
  thumbnail_url: string;
  external_url: string;
  year: string;
  is_featured: boolean;
  is_published: boolean;
}

const EMPTY_FORM: WorkFormState = {
  id: null,
  title: "",
  category: "Konten & Media",
  summary: "",
  thumbnail_url: "/images/works/work-gemini.webp",
  external_url: "",
  year: "2026",
  is_featured: true,
  is_published: true,
};

export default function AdminWorksPage() {
  const { data, refresh } = usePortfolioData();
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<WorkFormState>(EMPTY_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setFormOpen(true);
  };

  const openEdit = (work: Work) => {
    setForm({
      id: work.id,
      title: work.title,
      category: work.category,
      summary: work.summary,
      thumbnail_url: work.thumbnail_url,
      external_url: work.external_url ?? "",
      year: work.year,
      is_featured: work.is_featured,
      is_published: work.is_published,
    });
    setFormOpen(true);
  };

  const handleThumbnailUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file, 1.2);
      setForm((prev) => ({ ...prev, thumbnail_url: dataUrl }));
    } catch (err) {
      setFeedback({
        type: "error",
        message:
          err instanceof Error ? err.message : "Gagal mengunggah thumbnail.",
      });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const existing = data.works.find((item) => item.id === form.id);
    const payload: Work = {
      id: form.id ?? createId("work"),
      title: form.title.trim(),
      category: form.category,
      summary: form.summary.trim(),
      thumbnail_url: form.thumbnail_url.trim() || "/images/works/work-gemini.webp",
      external_url: form.external_url.trim() || null,
      year: form.year.trim() || "2026",
      sort_order: existing ? existing.sort_order : data.works.length + 1,
      is_featured: form.is_featured,
      is_published: form.is_published,
    };

    try {
      await portfolioService.saveWork(payload);
      await refresh();
      setFormOpen(false);
      setFeedback({
        type: "success",
        message: form.id
          ? "Karya berhasil diperbarui."
          : "Karya baru berhasil ditambahkan.",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        message: err instanceof Error ? err.message : "Gagal menyimpan karya.",
      });
    }
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= data.works.length) return;
    const ids = data.works.map((item) => item.id);
    [ids[index], ids[target]] = [ids[target], ids[index]];
    await portfolioService.reorderWorks(ids);
    await refresh();
  };

  const handleTogglePublish = async (work: Work) => {
    await portfolioService.saveWork({
      ...work,
      is_published: !work.is_published,
    });
    await refresh();
  };

  const handleDelete = async (id: string) => {
    await portfolioService.deleteWork(id);
    await refresh();
    setConfirmDeleteId(null);
    setFeedback({
      type: "success",
      message: "Karya berhasil dihapus.",
    });
  };

  return (
    <AdminShell>
      <AdminPageHeader
        title="Kelola Karya & Proyek"
        description="Atur portofolio konten Google Gemini, dokumentasi MC/Public Speaking, Event & PR, dan desain Canva."
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sage px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-deep"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Karya</span>
          </button>
        }
      />

      <AdminToast feedback={feedback} onDismiss={() => setFeedback(null)} />

      {formOpen ? (
        <div className="card-editorial mb-7 rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-ink/[0.06] pb-4">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {form.id ? "Edit Karya" : "Tambah Karya Baru"}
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
                <label htmlFor="work-title" className={labelClass}>
                  Judul Karya / Proyek
                </label>
                <input
                  id="work-title"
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
                <label htmlFor="work-year" className={labelClass}>
                  Tahun
                </label>
                <input
                  id="work-year"
                  type="text"
                  required
                  value={form.year}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, year: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="work-cat" className={labelClass}>
                  Kategori
                </label>
                <select
                  id="work-cat"
                  value={form.category}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      category: e.target.value as WorkCategory,
                    }))
                  }
                  className={inputClass}
                >
                  {WORK_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="work-url" className={labelClass}>
                  Tautan Video / Postingan / Dokumentasi (Opsional)
                </label>
                <input
                  id="work-url"
                  type="url"
                  value={form.external_url}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      external_url: e.target.value,
                    }))
                  }
                  placeholder="https://www.tiktok.com/..."
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="work-summary" className={labelClass}>
                Deskripsi Singkat
              </label>
              <textarea
                id="work-summary"
                rows={3}
                required
                value={form.summary}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, summary: e.target.value }))
                }
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-2xl bg-cream p-4 sm:grid-cols-12 sm:items-center">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white sm:col-span-4">
                <Image
                  src={form.thumbnail_url || "/images/works/work-gemini.webp"}
                  alt="Pratinjau thumbnail"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-3 sm:col-span-8">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-sage-tint px-4 py-2 text-xs font-semibold text-sage-deep hover:bg-sage hover:text-white">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Unggah Thumbnail</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => void handleThumbnailUpload(e)}
                      className="hidden"
                    />
                  </label>
                  <span className="text-xs text-ink-muted">
                    atau isi URL thumbnail di bawah
                  </span>
                </div>
                <input
                  type="text"
                  value={
                    form.thumbnail_url.startsWith("data:")
                      ? "(Gambar terunggah lokal)"
                      : form.thumbnail_url
                  }
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      thumbnail_url: e.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap gap-5">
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
                  <span>Tampilkan (Published)</span>
                </label>

                <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-ink">
                  <input
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        is_featured: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 accent-sage"
                  />
                  <span>Tandai Unggulan</span>
                </label>
              </div>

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
                  Simpan Karya
                </button>
              </div>
            </div>
          </form>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {data.works.map((work, index) => (
          <div
            key={work.id}
            className="card-editorial flex flex-col overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-[4/3] w-full bg-cream-soft">
              <Image
                src={work.thumbnail_url || "/images/works/work-gemini.webp"}
                alt={work.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-sage-tint px-3 py-0.5 text-xs font-semibold text-sage-deep">
                    {work.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {work.is_featured ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-cream-soft px-2.5 py-0.5 text-[11px] font-semibold text-sage-deep">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        Unggulan
                      </span>
                    ) : null}
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        work.is_published
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-cream-soft text-ink-muted"
                      }`}
                    >
                      {work.is_published ? "Tampil" : "Draft"}
                    </span>
                  </div>
                </div>

                <h3 className="mt-3 font-serif text-lg font-semibold text-ink">
                  {work.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted line-clamp-3">
                  {work.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ink/[0.06] pt-3">
                {work.external_url ? (
                  <a
                    href={work.external_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sage-deep hover:underline"
                  >
                    <span>Tautan</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-ink-muted">
                    Tahun {work.year}
                  </span>
                )}

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => void handleMove(index, -1)}
                    aria-label={`Naikkan ${work.title}`}
                    className="cursor-pointer rounded-lg bg-cream p-1.5 text-ink-muted hover:bg-sage-tint hover:text-sage-deep disabled:opacity-40"
                  >
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={index === data.works.length - 1}
                    onClick={() => void handleMove(index, 1)}
                    aria-label={`Turunkan ${work.title}`}
                    className="cursor-pointer rounded-lg bg-cream p-1.5 text-ink-muted hover:bg-sage-tint hover:text-sage-deep disabled:opacity-40"
                  >
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleTogglePublish(work)}
                    aria-label={work.is_published ? "Jadikan Draft" : "Tampilkan"}
                    className="cursor-pointer rounded-lg bg-cream p-1.5 text-ink-muted hover:bg-sage-tint hover:text-sage-deep"
                  >
                    {work.is_published ? (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(work)}
                    aria-label={`Edit ${work.title}`}
                    className="cursor-pointer rounded-lg bg-cream p-1.5 text-ink-muted hover:bg-sage-tint hover:text-sage-deep"
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {confirmDeleteId === work.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => void handleDelete(work.id)}
                        className="cursor-pointer rounded-lg bg-red-600 px-2 py-1 text-xs font-semibold text-white"
                      >
                        Hapus
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="cursor-pointer rounded-lg bg-cream-soft px-2 py-1 text-xs font-semibold text-ink"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(work.id)}
                      aria-label={`Hapus ${work.title}`}
                      className="cursor-pointer rounded-lg bg-cream p-1.5 text-ink-muted hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
