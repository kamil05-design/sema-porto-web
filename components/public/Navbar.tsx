"use client";

import { useState } from "react";
import { FileText, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#tentang", label: "Tentang" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#karya", label: "Karya" },
  { href: "#publikasi", label: "Publikasi" },
  { href: "#kontak", label: "Kontak" },
];

interface NavbarProps {
  displayName: string;
  onOpenCv: () => void;
}

export function Navbar({ displayName, onOpenCv }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ink/[0.06] bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="font-serif text-xl font-semibold tracking-tight text-ink transition-colors hover:text-sage-deep sm:text-2xl"
        >
          {displayName}
        </a>

        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-sage-deep"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCv}
            className="hidden cursor-pointer items-center gap-2 rounded-full bg-sage px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-sage-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-deep sm:inline-flex"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Lihat CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-sm ring-1 ring-ink/[0.06] transition-colors hover:bg-sage-tint hover:text-sage-deep md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-ink/[0.06] bg-cream px-4 pb-5 pt-3 shadow-lg md:hidden">
          <nav
            aria-label="Menu Mobile"
            className="flex flex-col gap-1.5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-sage-tint hover:text-sage-deep"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCv();
              }}
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-sage px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sage-deep"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Lihat CV (PDF)</span>
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
