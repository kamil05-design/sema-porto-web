"use client";

import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

export interface FeedbackState {
  type: "success" | "error";
  message: string;
}

export function AdminToast({
  feedback,
  onDismiss,
}: {
  feedback: FeedbackState | null;
  onDismiss: () => void;
}) {
  if (!feedback) return null;

  const isSuccess = feedback.type === "success";
  return (
    <div
      role="status"
      className={`mb-6 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-medium shadow-sm ${
        isSuccess
          ? "bg-sage-tint text-sage-deep"
          : "bg-red-50 text-red-800"
      }`}
    >
      <div className="flex items-center gap-2.5">
        {isSuccess ? (
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        <span>{feedback.message}</span>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Tutup notifikasi"
        className="cursor-pointer rounded-full p-1 opacity-75 transition-opacity hover:opacity-100"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {title}
        </h1>
        <p className="mt-1.5 text-sm text-ink-muted">{description}</p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export const inputClass =
  "w-full rounded-xl border border-ink/10 bg-cream/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-sage focus:bg-white focus:outline-none focus:ring-2 focus:ring-sage/20";

export const labelClass = "mb-1.5 block text-xs font-semibold text-ink";
