"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  BookOpenCheck,
  ExternalLink,
  Eye,
  EyeOff,
  Info,
  Pencil,
  Plus,
  Trash2,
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
import { createId, portfolioService } from "@/services/portfolioService";
import type { Publication } from "@/types/portfolio";

interface PublicationFormState {
  id: string | null;
  title: string;
  authors: string;
  role_badge: string;
  journal_name: string;
  accreditation: string;
  edition: string;
  article_url: string;
  is_published: boolean;
}

const EMPTY_FORM: PublicationFormState = {
  id: null,
  title: "",
  authors: "",
  role_badge: "Penulis Pertama",
  journal_name: "",
  accreditation: "Terakreditasi SINTA 5",
  edition: "",
  article_url: "",
  is_published: true,
};

export default function AdminPublicationsPage() {
  const { data, refresh } = usePortfolioData();
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<PublicationFormState>(EMPTY_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setFormOpen(true);
  };

  const openEdit = (pub: Publication) => {
    setForm({
      id: pub.id,
      title: pub.title,
      authors: pub.authors,
      role_badge: pub.role_badge,
      journal_name: pub.journal_name,
      accreditation: pub.accreditation,
      edition: pub.edition,
      article_url: pub.article_url ?? "",
      is_published: pub.is_published,
    });
    setFormOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const existing = data.publications.find((item) => item.id === form.id);
    const payload: Publication = {
      id: form.id ?? createId("pub"),
      title: form.title.trim(),
      authors: form.authors.trim(),
      role_badge: form.role_badge.trim(),
      journal_name: form.journal_name.trim(),
      accreditation: form.accreditation.trim(),
      edition: form.edition.trim(),
      article_url: form.article_url.trim() || null,
      sort_order: existing
        ? existing.sort_order
        : data.publications.length + 1,
      is_published: form.is_published,
    };

    await portfolioService.savePublication(payload);
    await refresh();
    setFormOpen(false);
    setFeedback({
      type: "success",
      message: form.id
        ? "Publikasi ilmiah berhasil diperbarui."
        : "Publikasi ilmiah baru berhasil ditambahkan.",
    });
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= data.publications.length) return;
    const ids = data.publications.map((item) => item.id);
    [ids[index], ids[target]] = [ids[target], ids[index]];
    await portfolioService.reorderPublications(ids);
    await refresh();
  };

  const handleTogglePublish = async (pub: Publication) => {
    await portfolioService.savePublication({
      ...pub,
      is_published: !pub.is_published,
    });
    await refresh();
  };

  const handleDelete = async (id: string) => {
    await portfolioService.deletePublication(id);
    await refresh();
    setConfirmDeleteId(null);
    setFeedback({
      type: "success",
      message: "Publikasi berhasil dihapus.",
    });
  };

  return (
    <AdminShell>
      <AdminPageHeader
        title="Kelola Publikasi Ilmiah"
        description="Tambah, ubah, atau sematkan tautan OJS/DOI artikel jurnal ilmiah yang telah terbit."
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sage px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-deep"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Publikasi</span>
          </button>
        }
      />

      <div className="mb-6 flex items-start gap-3 rounded-2xl bg-sage-tint/80 px-4 py-3.5 text-xs font-medium text-sage-deep sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          <strong>Aturan Publikasi:</strong> Dokumen Letter of Acceptance (LOA) tidak ditampilkan atau ditautkan di website publik. Isi kolom tautan hanya dengan URL artikel OJS atau DOI resmi setelah artikel terbit.
        </span>
      </div>

      <AdminToast feedback={feedback} onDismiss={() => setFeedback(null)} />

      {formOpen ? (
        <div className="card-editorial mb-7 rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-ink/[0.06] pb-4">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {form.id ? "Edit Publikasi" : "Tambah Publikasi Baru"}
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
            <div>
              <label htmlFor="pub-title" className={labelClass}>
                Judul Artikel Ilmiah
              </label>
              <input
                id="pub-title"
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
              <label htmlFor="pub-authors" className={labelClass}>
                Daftar Penulis
              </label>
              <input
                id="pub-authors"
                type="text"
                required
                value={form.authors}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, authors: e.target.value }))
                }
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pub-role" className={labelClass}>
                  Peran Penulis (Badge)
                </label>
                <input
                  id="pub-role"
                  type="text"
                  required
                  value={form.role_badge}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, role_badge: e.target.value }))
                  }
                  placeholder="Penulis Pertama / Penulis Kedua"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="pub-acc" className={labelClass}>
                  Akreditasi SINTA
                </label>
                <input
                  id="pub-acc"
                  type="text"
                  required
                  value={form.accreditation}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      accreditation: e.target.value,
                    }))
                  }
                  placeholder="Terakreditasi SINTA 4"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="pub-journal" className={labelClass}>
                  Nama Jurnal
                </label>
                <input
                  id="pub-journal"
                  type="text"
                  required
                  value={form.journal_name}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      journal_name: e.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="pub-edition" className={labelClass}>
                  Edisi / Volume & Tahun
                </label>
                <input
                  id="pub-edition"
                  type="text"
                  required
                  value={form.edition}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, edition: e.target.value }))
                  }
                  placeholder="Vol. 4 No. 6, November–Desember 2026"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="pub-url" className={labelClass}>
                URL Artikel OJS / DOI (Opsional)
              </label>
              <input
                id="pub-url"
                type="url"
                value={form.article_url}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, article_url: e.target.value }))
                }
                placeholder="https://journal.example.ac.id/..."
                className={inputClass}
              />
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
                  Simpan Publikasi
                </button>
              </div>
            </div>
          </form>
        </div>
      ) : null}

      <div className="space-y-4">
        {data.publications.map((pub, index) => (
          <div
            key={pub.id}
            className="card-editorial flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-start"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-sage-tint px-3 py-0.5 text-xs font-semibold text-sage-deep">
                  <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {pub.role_badge}
                </span>
                <span className="rounded-full bg-cream-soft px-3 py-0.5 text-xs font-semibold text-ink">
                  {pub.accreditation}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    pub.is_published
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-cream-soft text-ink-muted"
                  }`}
                >
                  {pub.is_published ? "Tampil" : "Draft"}
                </span>
              </div>

              <h3 className="mt-2.5 font-serif text-lg font-semibold text-ink">
                {pub.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{pub.authors}</p>
              <p className="mt-1.5 text-xs font-semibold text-sage-deep">
                {pub.journal_name} • {pub.edition}
              </p>

              {pub.article_url ? (
                <a
                  href={pub.article_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-sage-deep hover:underline"
                >
                  <span>Tautan Artikel</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-2 text-xs text-ink-muted">
                  URL artikel OJS/DOI belum ditambahkan.
                </p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                disabled={index === 0}
                onClick={() => void handleMove(index, -1)}
                aria-label={`Naikkan ${pub.title}`}
                className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-sage-tint hover:text-sage-deep disabled:opacity-40"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={index === data.publications.length - 1}
                onClick={() => void handleMove(index, 1)}
                aria-label={`Turunkan ${pub.title}`}
                className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-sage-tint hover:text-sage-deep disabled:opacity-40"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => void handleTogglePublish(pub)}
                aria-label={pub.is_published ? "Jadikan Draft" : "Tampilkan"}
                className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-sage-tint hover:text-sage-deep"
              >
                {pub.is_published ? (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => openEdit(pub)}
                aria-label={`Edit ${pub.title}`}
                className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-sage-tint hover:text-sage-deep"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
              </button>

              {confirmDeleteId === pub.id ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => void handleDelete(pub.id)}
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
                  onClick={() => setConfirmDeleteId(pub.id)}
                  aria-label={`Hapus ${pub.title}`}
                  className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-red-50 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
