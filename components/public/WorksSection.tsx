"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Eye, Sparkles } from "lucide-react";
import { WORK_CATEGORIES } from "@/data/mockPortfolio";
import type { Work, WorkCategory } from "@/types/portfolio";

type FilterOption = "Semua" | WorkCategory;

const FILTERS: FilterOption[] = ["Semua", ...WORK_CATEGORIES];

interface WorksSectionProps {
  works: Work[];
  onSelectWork: (work: Work) => void;
}

export function WorksSection({ works, onSelectWork }: WorksSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("Semua");

  const filteredWorks =
    activeCategory === "Semua"
      ? works
      : works.filter((work) => work.category === activeCategory);

  return (
    <section
      id="karya"
      className="scroll-mt-20 bg-cream-soft/80 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sage-deep">
              Portofolio Pilihan
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Karya & Proyek
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Dokumentasi produksi konten edukatif, perencanaan acara & PR, keterlibatan public speaking/MC, serta desain publikasi.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter kategori karya"
          className="mt-7 flex flex-wrap gap-2"
        >
          {FILTERS.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? "bg-sage text-white shadow-sm"
                    : "bg-white text-ink-muted hover:bg-sage-tint hover:text-sage-deep"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredWorks.length === 0 ? (
          <div className="card-editorial mt-8 rounded-2xl p-10 text-center">
            <p className="text-sm font-medium text-ink-muted">
              Belum ada karya yang dipublikasikan pada kategori ini.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredWorks.map((work) => (
              <article
                key={work.id}
                className="card-editorial card-editorial-hover group flex flex-col overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => onSelectWork(work)}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-cream-soft text-left focus-visible:outline-2 focus-visible:outline-sage-deep"
                  aria-label={`Lihat pratinjau ${work.title}`}
                >
                  <Image
                    src={work.thumbnail_url || "/images/works/work-gemini.webp"}
                    alt={work.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/10" />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-sage-tint px-3 py-1 text-xs font-semibold text-sage-deep">
                        {work.category}
                      </span>
                      <div className="flex items-center gap-2">
                        {work.is_featured ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-cream-soft px-2.5 py-0.5 text-[11px] font-semibold text-sage-deep">
                            <Sparkles className="h-3 w-3" aria-hidden="true" />
                            Unggulan
                          </span>
                        ) : null}
                        <span className="text-xs font-medium text-ink-muted">
                          {work.year}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-ink">
                      {work.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {work.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-ink/[0.06] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectWork(work)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-sage-tint px-3.5 py-1.5 text-xs font-semibold text-sage-deep transition-colors hover:bg-sage hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pratinjau</span>
                    </button>

                    {work.external_url ? (
                      <a
                        href={work.external_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage-deep transition-colors hover:text-ink"
                      >
                        <span>Lihat Dokumentasi</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
