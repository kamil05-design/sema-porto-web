"use client";

import Image from "next/image";
import { ArrowDownRight, FileText, MapPin, Sparkles } from "lucide-react";
import type { Profile } from "@/types/portfolio";

interface HeroSectionProps {
  profile: Profile;
  onOpenCv: () => void;
}

export function HeroSection({ profile, onOpenCv }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-cream pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-80 w-80 rounded-full bg-sage-tint/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-cream-soft blur-2xl"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          {profile.is_open_for_internship ? (
            <div className="mb-5 inline-flex max-w-full items-center gap-2.5 rounded-full bg-sage-tint px-4 py-1.5 text-xs font-semibold text-sage-deep sm:text-sm">
              <span
                className="animate-status-dot h-2 w-2 shrink-0 rounded-full bg-sage"
                aria-hidden="true"
              />
              <span className="leading-snug">{profile.internship_status_text}</span>
            </div>
          ) : (
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-cream-soft px-4 py-1.5 text-xs font-medium text-ink-muted sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-sage-deep" aria-hidden="true" />
              <span>Portofolio Personal & Kolaborasi Profesional</span>
            </div>
          )}

          <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
            {profile.headline}
          </h1>

          <p className="mt-3 text-base font-semibold text-sage-deep sm:text-lg">
            {profile.sub_headline}
          </p>

          <blockquote className="mt-5 border-l-2 border-sage pl-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            &ldquo;{profile.hero_quote}&rdquo;
          </blockquote>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-ink-muted sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-sage-deep" aria-hidden="true" />
              {profile.location}
            </span>
            <span aria-hidden="true" className="text-sage/60">
              •
            </span>
            <span>{profile.university}</span>
          </div>

          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-sage-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep sm:text-base"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Lihat CV</span>
            </button>

            <a
              href="#karya"
              className="card-editorial inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-ink transition-all hover:bg-sage-tint hover:text-sage-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep sm:text-base"
            >
              <span>Jelajahi Karya</span>
              <ArrowDownRight className="h-4 w-4 text-sage-deep" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[370px]">
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 h-full w-full rounded-[2rem] rounded-tl-[5rem] border border-sage/35 bg-sage-tint/70"
            />
            <div className="card-editorial relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] rounded-tl-[5rem] ring-1 ring-sage/20">
              <Image
                src={profile.avatar_url || "/images/sema-profile.webp"}
                alt={`Foto profil ${profile.display_name}`}
                fill
                preload
                sizes="(max-width: 768px) 300px, 370px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
