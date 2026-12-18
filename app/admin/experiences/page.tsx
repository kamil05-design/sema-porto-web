"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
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
import type { Experience } from "@/types/portfolio";

interface ExperienceFormState {
  id: string | null;
  role: string;
  organization: string;
  period_label: string;
  description: string;
  highlightsText: string;
  is_published: boolean;
}

const EMPTY_FORM: ExperienceFormState = {
  id: null,
  role: "",
  organization: "",
  period_label: "",
  description: "",
  highlightsText: "",
  is_published: true,
};

export default function AdminExperiencesPage() {
  const { data, refresh } = usePortfolioData();
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<ExperienceFormState>(EMPTY_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setFormOpen(true);
  };

  const openEdit = (exp: Experience) => {
    setForm({
      id: exp.id,
      role: exp.role,
      organization: exp.organization,
      period_label: exp.period_label,
      description: exp.description,
      highlightsText: exp.highlights.join("\n"),
      is_published: exp.is_published,
    });
    setFormOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const highlights = form.highlightsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const existing = data.experiences.find((item) => item.id === form.id);
    const payload: Experience = {
      id: form.id ?? createId("exp"),
      role: form.role.trim(),
      organization: form.organization.trim(),
      period_label: form.period_label.trim(),
      description: form.description.trim(),
      highlights,
      sort_order: existing
        ? existing.sort_order
        : data.experiences.length + 1,
      is_published: form.is_published,
    };

    await portfolioService.saveExperience(payload);
    await refresh();
    setFormOpen(false);
    setFeedback({
      type: "success",
      message: form.id
        ? "Pengalaman berhasil diperbarui."
        : "Pengalaman baru berhasil ditambahkan.",
    });
  };

  const handleMove = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= data.experiences.length) return;
    const ids = data.experiences.map((item) => item.id);
    [ids[index], ids[targetIndex]] = [ids[targetIndex], ids[index]];
    await portfolioService.reorderExperiences(ids);
    await refresh();
    setFeedback({
      type: "success",
      message: "Urutan pengalaman berhasil diperbarui.",
    });
  };

  const handleTogglePublish = async (exp: Experience) => {
    await portfolioService.saveExperience({
      ...exp,
      is_published: !exp.is_published,
    });
    await refresh();
  };

  const handleDelete = async (id: string) => {
    await portfolioService.deleteExperience(id);
    await refresh();
    setConfirmDeleteId(null);
    setFeedback({
      type: "success",
      message: "Item pengalaman berhasil dihapus.",
    });
  };

  return (
    <AdminShell>
      <AdminPageHeader
        title="Kelola Pengalaman"
        description="Tambah, ubah, hapus, dan atur urutan kronologis pengalaman organisasi, magang, maupun kerelawanan."
        action={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sage px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-deep"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Pengalaman</span>
          </button>
        }
      />

      <AdminToast feedback={feedback} onDismiss={() => setFeedback(null)} />

      {formOpen ? (
        <div className="card-editorial mb-7 rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-ink/[0.06] pb-4">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {form.id ? "Edit Pengalaman" : "Tambah Pengalaman Baru"}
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="exp-role" className={labelClass}>
                  Peran / Jabatan
                </label>
                <input
                  id="exp-role"
                  type="text"
                  required
                  value={form.role}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, role: e.target.value }))
                  }
                  placeholder="Contoh: Student Ambassador"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="exp-org" className={labelClass}>
                  Organisasi / Institusi
                </label>
                <input
                  id="exp-org"
                  type="text"
                  required
                  value={form.organization}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      organization: e.target.value,
                    }))
                  }
                  placeholder="Contoh: Google"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="exp-period" className={labelClass}>
                  Periode
                </label>
                <input
                  id="exp-period"
                  type="text"
                  required
                  value={form.period_label}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      period_label: e.target.value,
                    }))
                  }
                  placeholder="Contoh: Oktober 2026 – Sekarang"
                  className={inputClass}
                />
              </div>

              <div className="flex items-end pb-2">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-ink">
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
                  <span>Tampilkan di halaman publik</span>
                </label>
              </div>
            </div>

            <div>
              <label htmlFor="exp-desc" className={labelClass}>
                Deskripsi Singkat Peran
              </label>
              <textarea
                id="exp-desc"
                rows={3}
                required
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="exp-highlights" className={labelClass}>
                Poin Sorotan (1 poin per baris, opsional)
              </label>
              <textarea
                id="exp-highlights"
                rows={3}
                value={form.highlightsText}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    highlightsText: e.target.value,
                  }))
                }
                placeholder="Contoh: Produksi konten edukatif Google Gemini"
                className={inputClass}
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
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
                Simpan Pengalaman
              </button>
            </div>
          </form>
        </div>
      ) : null}

      <div className="space-y-4">
        {data.experiences.map((exp, index) => (
          <div
            key={exp.id}
            className="card-editorial flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-start"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-sage-tint px-3 py-0.5 text-xs font-semibold text-sage-deep">
                  {exp.period_label}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    exp.is_published
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-cream-soft text-ink-muted"
                  }`}
                >
                  {exp.is_published ? "Tampil" : "Draft"}
                </span>
              </div>

              <h3 className="mt-2 font-serif text-lg font-semibold text-ink">
                {exp.role}
              </h3>
              <p className="text-sm font-semibold text-sage-deep">
                {exp.organization}
              </p>
              <p className="mt-2 text-sm text-ink-muted">{exp.description}</p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={index === 0}
                onClick={() => void handleMove(index, -1)}
                title="Naikkan urutan"
                aria-label={`Naikkan ${exp.role}`}
                className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-sage-tint hover:text-sage-deep disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={index === data.experiences.length - 1}
                onClick={() => void handleMove(index, 1)}
                title="Turunkan urutan"
                aria-label={`Turunkan ${exp.role}`}
                className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-sage-tint hover:text-sage-deep disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => void handleTogglePublish(exp)}
                title={exp.is_published ? "Jadikan Draft" : "Tampilkan"}
                aria-label={exp.is_published ? "Jadikan Draft" : "Tampilkan"}
                className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-sage-tint hover:text-sage-deep"
              >
                {exp.is_published ? (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => openEdit(exp)}
                title="Edit"
                aria-label={`Edit ${exp.role}`}
                className="cursor-pointer rounded-xl bg-cream p-2 text-ink-muted hover:bg-sage-tint hover:text-sage-deep"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
              </button>

              {confirmDeleteId === exp.id ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => void handleDelete(exp.id)}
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
                  onClick={() => setConfirmDeleteId(exp.id)}
                  title="Hapus"
                  aria-label={`Hapus ${exp.role}`}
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
