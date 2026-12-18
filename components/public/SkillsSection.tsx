import { Compass, Laptop } from "lucide-react";
import type { Skill } from "@/types/portfolio";

interface SkillsSectionProps {
  skills: Skill[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const competencies = skills.filter((s) => s.category === "competency");
  const tools = skills.filter((s) => s.category === "tool");

  return (
    <section
      id="keahlian"
      className="scroll-mt-20 bg-cream-soft/80 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sage-deep">
            Kompetensi
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Keahlian & Perangkat
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            Kombinasi keterampilan komunikasi, manajemen acara, dan perangkat digital pendukung kerja kreatif.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="card-editorial rounded-2xl p-6 sm:p-7 lg:col-span-7">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sage-tint text-sage-deep">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-ink">
                  Keahlian Utama
                </h3>
                <p className="text-xs font-medium text-ink-muted">
                  Core Competencies
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {competencies.map((item) => (
                <span
                  key={item.id}
                  className="inline-flex items-center rounded-full bg-sage-tint px-4 py-2 text-xs font-semibold text-sage-deep sm:text-sm"
                >
                  {item.name}
                </span>
              ))}
            </div>
          </div>

          <div className="card-editorial rounded-2xl p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sage-tint text-sage-deep">
                <Laptop className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-ink">
                  Perangkat & Digital
                </h3>
                <p className="text-xs font-medium text-ink-muted">Tools</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {tools.map((tool) => (
                <div
                  key={tool.id}
                  className="flex items-center gap-2.5 rounded-xl bg-cream px-4 py-3 text-sm font-semibold text-ink"
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-sage"
                    aria-hidden="true"
                  />
                  <span>{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
