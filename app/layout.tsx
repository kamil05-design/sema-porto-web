import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sema-amalia.vercel.app"),
  title: {
    default: "Sema Amalia — Portofolio Event, Community, PR & Public Speaking",
    template: "%s | Sema Amalia",
  },
  description:
    "Portofolio personal Sema Amalia, mahasiswi Semester 5 Bimbingan Konseling Islam UIN SMH Banten. Berfokus pada peluang magang Event & Community, Social Media/PR, Public Speaking, dan produksi konten digital.",
  keywords: [
    "Sema Amalia",
    "Portofolio Magang",
    "Event & Community",
    "Public Relations",
    "Public Speaker",
    "Master of Ceremony",
    "Bimbingan Konseling Islam",
    "UIN SMH Banten",
  ],
  authors: [{ name: "Sema Amalia" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Portofolio Sema Amalia",
    title: "Sema Amalia — Portofolio Event, Community, PR & Public Speaking",
    description:
      "Mahasiswi Bimbingan Konseling Islam UIN SMH Banten • Public Speaker • Creative Event & PR. Terbuka untuk peluang magang dan kolaborasi profesional.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sema Amalia — Portofolio Event, Community, PR & Public Speaking",
    description:
      "Mahasiswi Bimbingan Konseling Islam UIN SMH Banten • Public Speaker • Creative Event & PR.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-ink font-sans antialiased flex flex-col">
        {children}
      </body>
    </html>
  );
}
