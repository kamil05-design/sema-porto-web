"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, FileText, Lock, Mail } from "lucide-react";
import type { Profile } from "@/types/portfolio";

interface ContactFooterProps {
  profile: Profile;
  onOpenCv: () => void;
}

function LinkedinBrandIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramBrandIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokBrandIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function formatSocialHandle(url: string, fallback: string): string {
  try {
    const clean = url.replace(/\/+$/, "");
    const parts = clean.split("/");
    const last = parts[parts.length - 1];
    if (!last) return fallback;
    if (url.includes("linkedin.com")) {
      return `linkedin.com/in/${last}`;
    }
    return last.startsWith("@") ? last : `@${last}`;
  } catch {
    return fallback;
  }
}

export function ContactFooter({ profile, onOpenCv }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const el = document.createElement("textarea");
      el.value = profile.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const socials = [
    {
      label: "LinkedIn",
      handle: formatSocialHandle(
        profile.linkedin_url,
        "linkedin.com/in/sema-amalia-031a49392"
      ),
      href: profile.linkedin_url,
      icon: LinkedinBrandIcon,
    },
    {
      label: "Instagram",
      handle: formatSocialHandle(profile.instagram_url, "@sema_amalia"),
      href: profile.instagram_url,
      icon: InstagramBrandIcon,
    },
    {
      label: "TikTok",
      handle: formatSocialHandle(profile.tiktok_url, "@semaamlya"),
      href: profile.tiktok_url,
      icon: TikTokBrandIcon,
    },
  ];

  return (
    <footer id="kontak" className="scroll-mt-20 bg-cream pt-14 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-sage-deep px-6 py-10 text-white shadow-lg sm:px-10 sm:py-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sage-tint">
                Kontak & Kolaborasi
              </span>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Mari Terhubung untuk Peluang Magang & Kolaborasi
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                Terbuka untuk diskusi peluang magang Event & Community, Social Media / PR, posisi umum, maupun undangan Public Speaking & Master of Ceremony (MC).
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-sage-deep shadow-sm transition-all hover:bg-sage-tint"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Lihat CV (PDF)</span>
                </button>

                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Kirim Email</span>
                </a>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-sage-tint/90">
                  Alamat Email Resmi
                </p>
                <p className="mt-1 break-all text-sm font-semibold text-white sm:text-base">
                  {profile.email}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-sage-deep transition-colors hover:bg-sage-tint"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Kirim Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/25"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Email Disalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-sm transition-colors hover:bg-white/20"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <Icon className="h-4 w-4 shrink-0 text-sage-tint" />
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-white/75">
                            {social.label}
                          </p>
                          <p className="truncate font-semibold text-white">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-white/70"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-8 text-xs text-ink-muted sm:flex-row">
          <p>
            &copy; 2026 {profile.display_name}. Seluruh informasi kontak pribadi resmi tercantum di dalam dokumen CV.
          </p>
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium text-ink-muted transition-colors hover:bg-sage-tint hover:text-sage-deep"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Admin CMS</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
