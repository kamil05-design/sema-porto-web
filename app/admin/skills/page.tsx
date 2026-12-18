"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Compass, Laptop, Plus, Trash2 } from "lucide-react";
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
import type { Skill, SkillCategory } from "@/types/portfolio";

export default function AdminSkillsPage() {
  const { data, refresh } = usePortfolioData();
  const [name, setName] = useState("");
  const [category, setCategory] = useState<SkillCategory>("competency");
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const competencies = data.skills.filter((s) => s.category === "competency");
  const tools = data.skills.filter((s) => s.category === "tool");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    const groupItems = category === "competency" ? competencies : tools;
    const newSkill: Skill = {
      id: createId(category === "competency" ? "skill" : "tool"),
      name: trimmed,
      category,
      sort_order: groupItems.length + 1,
    };

    await portfolioService.saveSkill(newSkill);
    await refresh();
    setName("");
    setFeedback({
      type: "success",
      message: `"${trimmed}" berhasil ditambahkan.`,
    });
  };

  const handleMove = async (
    group: SkillCategory,
    list: Skill[],
    index: number,
    direction: -1 | 1
  ) => {
    const target = index + direction;
    if (target < 0 || target >= list.length) return;
    const ids = list.map((s) => s.id);
    [ids[index], ids[target]] = [ids[target], ids[index]];
    await portfolioService.reorderSkills(group, ids);
    await refresh();
  };

  const handleDelete = async (skill: Skill) => {
    await portfolioService.deleteSkill(skill.id);
    await refresh();
    setFeedback({
      type: "success",
      message: `"${skill.name}" berhasil dihapus.`,
    });
  };

  const renderGroup = (
    title: string,
    subtitle: string,
    groupKey: SkillCategory,
    items: Skill[],
    Icon: typeof Compass
  ) => (
    <div className="card-editorial rounded-2xl p-6">
      <div className="flex items-center gap-3 border-b border-ink/[0.06] pb-4">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sage-tint text-sage-deep">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-serif text-xl font-semibold text-ink">{title}</h2>
          <p className="text-xs text-ink-muted">{subtitle}</p>
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 rounded-xl bg-cream px-4 py-2.5"
          >
            <span className="text-sm font-semibold text-ink">{item.name}</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => void handleMove(groupKey, items, idx, -1)}
                aria-label={`Naikkan ${item.name}`}
                className="cursor-pointer rounded-lg p-1.5 text-ink-muted hover:bg-white hover:text-sage-deep disabled:opacity-40"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={idx === items.length - 1}
                onClick={() => void handleMove(groupKey, items, idx, 1)}
                aria-label={`Turunkan ${item.name}`}
                className="cursor-pointer rounded-lg p-1.5 text-ink-muted hover:bg-white hover:text-sage-deep disabled:opacity-40"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(item)}
                aria-label={`Hapus ${item.name}`}
                className="cursor-pointer rounded-lg p-1.5 text-ink-muted hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <AdminShell>
      <AdminPageHeader
        title="Kelola Keahlian & Perangkat"
        description="Atur daftar keahlian pada kelompok Core Competencies dan Tools."
      />

      <AdminToast feedback={feedback} onDismiss={() => setFeedback(null)} />

      {/* Form Tambah */}
      <form
        onSubmit={handleAdd}
        className="card-editorial mb-7 rounded-2xl p-6"
      >
        <h2 className="font-serif text-lg font-semibold text-ink">
          Tambah Keahlian atau Perangkat Baru
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-6">
            <label htmlFor="skill-name" className={labelClass}>
              Nama Keahlian / Perangkat
            </label>
            <input
              id="skill-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Content Writing atau Notion"
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="skill-cat" className={labelClass}>
              Kelompok
            </label>
            <select
              id="skill-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as SkillCategory)}
              className={inputClass}
            >
              <option value="competency">Keahlian Utama (Core Competencies)</option>
              <option value="tool">Perangkat & Digital (Tools)</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-sage px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sage-deep"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Tambah</span>
            </button>
          </div>
        </div>
      </form>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {renderGroup(
          "Keahlian Utama",
          "Core Competencies",
          "competency",
          competencies,
          Compass
        )}
        {renderGroup(
          "Perangkat & Digital",
          "Tools",
          "tool",
          tools,
          Laptop
        )}
      </div>
    </AdminShell>
  );
}
