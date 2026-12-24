import { ExternalLink, GraduationCap } from "lucide-react";

import {
  achievements,
  certifications,
  education,
  events,
  experience,
  profile,
  skillGroups,
} from "@/data/portfolio";

import { Section } from "./Section";

function Chip({ children }: { children: string }) {
  return (
    <li className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-secondary-foreground">
      {children}
    </li>
  );
}

export function AboutSection() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:items-start">
        <img
          src={profile.images.about}
          alt="Shreyansh Jaiswal in a green shirt with a lanyard"
          width={1000}
          height={1333}
          loading="lazy"
          className="mx-auto aspect-[4/5] w-full max-w-xs rounded-3xl border border-border object-cover md:max-w-none"
        />
        <div className="space-y-5 text-lg leading-relaxed">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="grid gap-6 pt-4 text-base sm:grid-cols-2">
            <div>
              <h3 className="font-display font-semibold">Roles I'm looking for</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.targetRoles.map((role) => (
                  <Chip key={role}>{role}</Chip>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display font-semibold">Focus areas</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.focusAreas.map((area) => (
                  <Chip key={area}>{area}</Chip>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function EducationSection() {
  return (
    <Section id="education" title="Education">
      <ol className="space-y-0 border-l-2 border-border">
        {education.map((item) => (
          <li key={item.title} className="relative pb-8 pl-8 last:pb-0">
            <span className="absolute -left-[11px] top-1 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <GraduationCap className="size-3" />
            </span>
            <h3 className="font-display text-xl font-semibold">{item.title}</h3>
            <p className="text-muted-foreground">{item.place}</p>
            <p className="mt-1 font-medium">{item.detail}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills and technologies">
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="font-display text-lg font-semibold">{group.label}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <h3 className="font-display text-lg font-semibold">Strengths</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {profile.strengths.map((item) => (
            <Chip key={item}>{item}</Chip>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience and achievements">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="font-display text-xl font-semibold">Experience</h3>
          <ul className="mt-4 space-y-4">
            {experience.map((item) => (
              <li key={item.title} className="rounded-2xl border border-border p-5">
                <p className="font-display font-semibold">{item.title}</p>
                <p className="mt-1 text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-xl font-semibold">Achievements</h3>
          <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-primary">
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function CertificationsSection() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="grid gap-6 md:grid-cols-2">
        {certifications.map((cert) => (
          <li key={cert.title} className="overflow-hidden rounded-3xl border border-border bg-card">
            {cert.image ? (
              <a
                href={cert.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open the ${cert.title} certificate image in a new tab`}
              >
                <img
                  src={cert.image}
                  alt={cert.imageAlt ?? cert.title}
                  width={1400}
                  height={992}
                  loading="lazy"
                  className="w-full border-b border-border object-cover"
                />
              </a>
            ) : null}
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold">{cert.title}</h3>
              <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              <p className="mt-3">{cert.detail}</p>
              {cert.verifyUrl ? (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  Verification page <ExternalLink className="size-3.5" />
                </a>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function EventsSection() {
  return (
    <Section id="events" title="Events and activities">
      <ul className="grid gap-6 sm:grid-cols-2">
        {events.map((event) => (
          <li key={event.image} className="group overflow-hidden rounded-3xl border border-border bg-card">
            <div className="overflow-hidden">
              <img
                src={event.image}
                alt={event.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-semibold">{event.title}</h3>
              <p className="mt-1 text-muted-foreground">{event.caption}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
