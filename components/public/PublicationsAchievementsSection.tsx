"use client";

import {
  Award,
  BookOpenCheck,
  ExternalLink,
  FileCheck2,
  Mic2,
} from "lucide-react";
import type { Achievement, Publication } from "@/types/portfolio";

interface PublicationsAchievementsSectionProps {
  publications: Publication[];
  achievements: Achievement[];
  onSelectCertificate: (achievement: Achievement) => void;
}

export function PublicationsAchievementsSection({
  publications,
  achievements,
  onSelectCertificate,
}: PublicationsAchievementsSectionProps) {
  return (
    <section id="publikasi" className="scroll-mt-20 bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-16 px-4 sm:px-6 lg:px-8">
        {/* Publikasi Ilmiah */}
        <div>
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sage-deep">
              Kontribusi Akademik
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Publikasi Ilmiah
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Artikel penelitian yang telah diterbitkan pada jurnal ilmiah terakreditasi nasional (SINTA).
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {publications.map((pub) => (
              <article
                key={pub.id}
                className="card-editorial card-editorial-hover flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-tint px-3 py-1 text-xs font-semibold text-sage-deep">
                      <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {pub.role_badge}
                    </span>
                    <span className="rounded-full bg-cream-soft px-3 py-1 text-xs font-semibold text-ink">
                      {pub.accreditation}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-ink">
                    {pub.title}
                  </h3>

                  <p className="mt-3 text-sm text-ink-muted">
                    <span className="font-medium text-ink">Penulis:</span>{" "}
                    {pub.authors}
                  </p>
                </div>

                <div className="mt-5 border-t border-ink/[0.06] pt-4">
                  <p className="text-sm font-semibold text-sage-deep">
                    {pub.journal_name}
                  </p>
                  <p className="mt-1 text-xs font-medium text-ink-muted">
                    {pub.edition}
                  </p>

                  {pub.article_url ? (
                    <a
                      href={pub.article_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-sage-tint px-3.5 py-1.5 text-xs font-semibold text-sage-deep transition-colors hover:bg-sage hover:text-white"
                    >
                      <span>Buka Artikel (OJS/DOI)</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Prestasi, Pembicara & Sertifikat */}
        <div id="prestasi" className="scroll-mt-24">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sage-deep">
              Rekognisi & Pembicara
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Prestasi, Pembicara & Sertifikat
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {achievements.map((ach) => {
              const isSpeaking = ach.type === "Public Speaking";
              const Icon = isSpeaking ? Mic2 : Award;
              return (
                <article
                  key={ach.id}
                  className="card-editorial card-editorial-hover flex flex-col justify-between rounded-2xl p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-tint px-3 py-1 text-xs font-semibold text-sage-deep">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        {ach.type}
                      </span>
                      <span className="text-xs font-medium text-ink-muted">
                        {ach.year}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-ink">
                      {ach.title}
                    </h3>

                    {ach.subtitle_or_theme ? (
                      <p className="mt-2.5 text-sm italic leading-relaxed text-ink-muted">
                        {ach.subtitle_or_theme}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.06] pt-4">
                    <span className="text-xs font-semibold text-sage-deep">
                      {ach.issuer}
                    </span>

                    {ach.certificate_file_url ? (
                      <button
                        type="button"
                        onClick={() => onSelectCertificate(ach)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-sage px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-sage-deep"
                      >
                        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Lihat Sertifikat</span>
                      </button>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
