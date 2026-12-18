"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, KeyRound, Lock, Mail, Sparkles } from "lucide-react";
import { inputClass, labelClass } from "@/components/admin/AdminUi";
import {
  DEMO_ADMIN_CREDENTIALS,
  portfolioService,
} from "@/services/portfolioService";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (portfolioService.getSession()) {
      router.replace("/admin");
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const result = await portfolioService.login(email, password);
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error ?? "Gagal masuk ke Admin CMS.");
      return;
    }
    router.replace("/admin");
  };

  const fillDemo = () => {
    setEmail(DEMO_ADMIN_CREDENTIALS.email);
    setPassword(DEMO_ADMIN_CREDENTIALS.password);
    setError(null);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 py-10">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-sage-deep transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Kembali ke Website Portofolio</span>
        </Link>

        <div className="card-editorial rounded-3xl p-7 sm:p-8">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-tint text-sage-deep">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>

          <h1 className="mt-4 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            Masuk Admin CMS
          </h1>
          <p className="mt-1.5 text-sm text-ink-muted">
            Kelola profil, CV, pengalaman, karya, publikasi, dan sertifikat Sema Amalia.
          </p>

          <div className="mt-5 rounded-2xl bg-sage-tint/70 p-4 text-xs text-sage-deep">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Akun Simulasi Fase 1
              </span>
              <button
                type="button"
                onClick={fillDemo}
                className="cursor-pointer rounded-full bg-white px-3 py-1 font-semibold text-sage-deep shadow-xs transition-colors hover:bg-sage hover:text-white"
              >
                Isi Otomatis
              </button>
            </div>
            <p className="mt-2">
              Email: <code className="font-semibold">{DEMO_ADMIN_CREDENTIALS.email}</code>
            </p>
            <p className="mt-0.5">
              Kata sandi: <code className="font-semibold">{DEMO_ADMIN_CREDENTIALS.password}</code>
            </p>
          </div>

          {error ? (
            <div
              role="alert"
              className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
            >
              {error}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className={labelClass}>
                Email Admin
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="semaamalia16@gmail.com"
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className={labelClass}>
                Kata Sandi
              </label>
              <div className="relative">
                <KeyRound
                  className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full cursor-pointer rounded-full bg-sage px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sage-deep disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Memproses..." : "Masuk ke Dashboard"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
