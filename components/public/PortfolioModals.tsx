"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import type { Achievement, Work } from "@/types/portfolio";

function useModalKeyAndScrollLock(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);
}

interface CvPreviewModalProps {
  isOpen: boolean;
  cvUrl: string;
  cvFileName?: string;
  displayName: string;
  onClose: () => void;
}

export function CvPreviewModal({
  isOpen,
  cvUrl,
  cvFileName,
  displayName,
  onClose,
}: CvPreviewModalProps) {
  useModalKeyAndScrollLock(isOpen, onClose);
  if (!isOpen) return null;

  const downloadName = cvFileName || "CV-Sema-Amalia.pdf";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-cream shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/[0.08] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sage-tint text-sage-deep">
              <FileText className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="cv-modal-title"
                className="font-serif text-lg font-semibold text-ink"
              >
                Curriculum Vitae — {displayName}
              </h3>
              <p className="text-xs text-ink-muted">{downloadName}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-cream-soft px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-sage-tint hover:text-sage-deep"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Buka di Tab Baru</span>
            </a>

            <a
              href={cvUrl}
              download={downloadName}
              className="inline-flex items-center gap-1.5 rounded-full bg-sage px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sage-deep"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Unduh PDF</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau CV"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-cream-soft text-ink transition-colors hover:bg-sage-tint hover:text-sage-deep"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-cream-soft p-2 sm:p-4">
          <iframe
            src={cvUrl}
            title={`Pratinjau CV ${displayName}`}
            className="h-full w-full rounded-2xl bg-white shadow-inner"
          />
        </div>
      </div>
    </div>
  );
}

interface WorkLightboxModalProps {
  work: Work | null;
  onClose: () => void;
}

export function WorkLightboxModal({ work, onClose }: WorkLightboxModalProps) {
  useModalKeyAndScrollLock(Boolean(work), onClose);
  if (!work) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[4/3] w-full bg-cream-soft">
          <Image
            src={work.thumbnail_url || "/images/works/work-gemini.webp"}
            alt={work.title}
            fill
            sizes="(max-width: 768px) 100vw, 680px"
            className="object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau karya"
            className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-ink shadow-md transition-colors hover:bg-sage hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-sage-tint px-3 py-1 text-xs font-semibold text-sage-deep">
              {work.category}
            </span>
            <span className="text-xs font-medium text-ink-muted">
              Tahun {work.year}
            </span>
          </div>

          <h3
            id="work-modal-title"
            className="mt-4 font-serif text-2xl font-semibold text-ink"
          >
            {work.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {work.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-ink/[0.06] pt-4">
            {work.external_url ? (
              <a
                href={work.external_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-sage px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sage-deep"
              >
                <span>Buka Tautan Dokumentasi</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full bg-cream-soft px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-sage-tint hover:text-sage-deep"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CertificateModalProps {
  achievement: Achievement | null;
  onClose: () => void;
}

export function CertificateModal({
  achievement,
  onClose,
}: CertificateModalProps) {
  useModalKeyAndScrollLock(Boolean(achievement), onClose);
  if (!achievement || !achievement.certificate_file_url) return null;

  const url = achievement.certificate_file_url;
  const isPdf =
    url.startsWith("data:application/pdf") || url.toLowerCase().endsWith(".pdf");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-ink/[0.08] px-6 py-4">
          <div>
            <h3
              id="cert-modal-title"
              className="font-serif text-lg font-semibold text-ink"
            >
              Sertifikat — {achievement.title}
            </h3>
            <p className="text-xs text-ink-muted">
              {achievement.issuer} • {achievement.year}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={url}
              download={achievement.certificate_file_name || "sertifikat"}
              className="inline-flex items-center gap-1.5 rounded-full bg-sage px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sage-deep"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Unduh</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup sertifikat"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-cream-soft text-ink transition-colors hover:bg-sage-tint hover:text-sage-deep"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-cream-soft p-4">
          {isPdf ? (
            <iframe
              src={url}
              title={`Sertifikat ${achievement.title}`}
              className="h-[70vh] w-full rounded-2xl bg-white"
            />
          ) : (
            <div className="relative mx-auto flex min-h-[360px] w-full items-center justify-center">
              <Image
                src={url}
                alt={`Sertifikat ${achievement.title}`}
                width={1000}
                height={700}
                className="max-h-[70vh] w-auto rounded-2xl object-contain shadow-md"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
