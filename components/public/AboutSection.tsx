import { Award, BookOpen, Briefcase, GraduationCap } from "lucide-react";
import type { Profile } from "@/types/portfolio";

interface AboutSectionProps {
  profile: Profile;
  publicationsCount: number;
}

export function AboutSection({
  profile,
  publicationsCount,
}: AboutSectionProps) {
  const highlights = [
    {
      icon: GraduationCap,
      label: "Pendidikan",
      value: profile.university,
    },
    {
      icon: Briefcase,
      label: "Fokus Magang",
      value: "Event & Community, Social Media/PR, & Umum",
    },
    {
      icon: BookOpen,
      label: "Publikasi Ilmiah",
      value: `${publicationsCount} Artikel Jurnal Terakreditasi SINTA 4 & 5`,
    },
    {
      icon: Award,
      label: "Prestasi",
      value: "Juara 3 Program BK Tingkat Nasional",
    },
  ];

  return (
    <section
      id="tentang"
      className="scroll-mt-20 bg-cream-soft/80 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-sage-tint px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sage-deep">
              Tentang Saya
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Empati Konseling, Eksekusi Acara & Komunikasi Publik
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {profile.bio}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="card-editorial card-editorial-hover flex flex-col justify-between rounded-2xl p-6"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage-tint text-sage-deep">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-sage-deep">
                      {item.label}
                    </p>
                    <p className="mt-1.5 text-base font-semibold leading-snug text-ink">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
