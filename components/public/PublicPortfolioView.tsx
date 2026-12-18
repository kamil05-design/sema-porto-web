"use client";

import { useState } from "react";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import type { Achievement, Work } from "@/types/portfolio";
import { AboutSection } from "./AboutSection";
import { ContactFooter } from "./ContactFooter";
import { ExperienceSection } from "./ExperienceSection";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import {
  CertificateModal,
  CvPreviewModal,
  WorkLightboxModal,
} from "./PortfolioModals";
import { PublicationsAchievementsSection } from "./PublicationsAchievementsSection";
import { SkillsSection } from "./SkillsSection";
import { WorksSection } from "./WorksSection";

export function PublicPortfolioView() {
  const { data } = usePortfolioData();
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);
  const [selectedAchievement, setSelectedAchievement] =
    useState<Achievement | null>(null);

  const publishedExperiences = data.experiences.filter((e) => e.is_published);
  const publishedWorks = data.works.filter((w) => w.is_published);
  const publishedPublications = data.publications.filter((p) => p.is_published);
  const publishedAchievements = data.achievements.filter((a) => a.is_published);

  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <Navbar
        displayName={data.profile.display_name}
        onOpenCv={() => setCvModalOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          profile={data.profile}
          onOpenCv={() => setCvModalOpen(true)}
        />
        <AboutSection
          profile={data.profile}
          publicationsCount={publishedPublications.length}
        />
        <ExperienceSection experiences={publishedExperiences} />
        <WorksSection
          works={publishedWorks}
          onSelectWork={(work) => setSelectedWork(work)}
        />
        <PublicationsAchievementsSection
          publications={publishedPublications}
          achievements={publishedAchievements}
          onSelectCertificate={(ach) => setSelectedAchievement(ach)}
        />
        <SkillsSection skills={data.skills} />
      </main>

      <ContactFooter
        profile={data.profile}
        onOpenCv={() => setCvModalOpen(true)}
      />

      <CvPreviewModal
        isOpen={cvModalOpen}
        cvUrl={data.profile.cv_pdf_url || "/docs/CV-Sema-Amalia.pdf"}
        cvFileName={data.profile.cv_file_name}
        displayName={data.profile.display_name}
        onClose={() => setCvModalOpen(false)}
      />

      <WorkLightboxModal
        work={selectedWork}
        onClose={() => setSelectedWork(null)}
      />

      <CertificateModal
        achievement={selectedAchievement}
        onClose={() => setSelectedAchievement(null)}
      />
    </div>
  );
}
