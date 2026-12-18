import { Calendar, CheckCircle2 } from "lucide-react";
import type { Experience } from "@/types/portfolio";

interface ExperienceSectionProps {
  experiences: Experience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  return (
    <section id="pengalaman" className="scroll-mt-20 bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sage-deep">
            Perjalanan & Kepemimpinan
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Pengalaman Organisasi, Komunitas & Program
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            Disusun secara kronologis dari peran terbaru untuk memudahkan peninjauan rekam jejak kontribusi.
          </p>
        </div>

        <div className="relative mt-10 space-y-6 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-sage/30 sm:before:left-6">
          {experiences.map((exp, index) => (
            <article
              key={exp.id}
              className="relative pl-11 sm:pl-16"
            >
              <span
                aria-hidden="true"
                className={`absolute left-2.5 top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-cream sm:left-[17px] ${
                  index === 0 ? "bg-sage-deep" : "bg-sage"
                }`}
              />
              <div className="card-editorial card-editorial-hover rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-sage-deep sm:text-base">
                      {exp.organization}
                    </p>
                  </div>
                  <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold text-sage-deep">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {exp.period_label}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {exp.description}
                </p>

                {exp.highlights.length > 0 ? (
                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {exp.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs leading-relaxed text-ink sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-sage-deep"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
