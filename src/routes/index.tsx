import { createFileRoute } from "@tanstack/react-router";

import { ContactSection } from "@/components/portfolio/ContactForm";
import { Hero } from "@/components/portfolio/Hero";
import { PageShell } from "@/components/portfolio/PageShell";
import {
  AboutSection,
  CertificationsSection,
  EducationSection,
  EventsSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
} from "@/components/portfolio/Sections";
import { profile } from "@/data/portfolio";

const title = `${profile.name} | AI/ML & Software Development`;
const description = profile.summary;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageShell>
      <Hero />
      <AboutSection />
      <EducationSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <CertificationsSection />
      <EventsSection />
      <ContactSection />
    </PageShell>
  );
}
