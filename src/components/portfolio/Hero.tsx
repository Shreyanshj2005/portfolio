import { ArrowDown, Download, Github } from "lucide-react";

import { profile, projects, certifications } from "@/data/portfolio";

function SignalLine() {
  return (
    <svg
      viewBox="0 0 400 60"
      aria-hidden
      className="signal-line absolute inset-x-0 bottom-0 h-14 w-full text-primary"
      preserveAspectRatio="none"
    >
      <path
        d="M0 30 C 20 30, 25 8, 45 8 S 70 52, 90 52 S 115 30, 135 30 L 170 30 L 182 6 L 198 54 L 210 30 L 260 30 C 280 30, 285 12, 305 12 S 330 48, 350 48 S 375 30, 400 30"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" className="mx-auto w-full max-w-6xl px-5 pb-8 pt-10 sm:px-8 md:py-14">
      <div className="grid items-center gap-10 md:grid-cols-[1.25fr_1fr] md:gap-14">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <span className="size-2 rounded-full bg-emerald-500" /> Open to internships
          </p>
          <p className="text-sm font-medium text-muted-foreground">
            {profile.role} · {profile.location}
          </p>
          <h1 className="font-display mt-4 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.resume}
              download={profile.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Download className="size-4" /> Download resume
            </a>
            <a
              href={profile.github}
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Github className="size-4" /> GitHub
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowDown className="size-4" /> See projects
            </a>
          </div>

          <dl className="mt-8 border-t border-border pt-5 flex flex-wrap gap-x-10 gap-y-4 text-sm">
            <div>
              <dt className="text-muted-foreground">CGPA</dt>
              <dd className="font-display text-2xl font-semibold">{profile.cgpa}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Projects</dt>
              <dd className="font-display text-2xl font-semibold">{projects.length}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Certifications</dt>
              <dd className="font-display text-2xl font-semibold">{certifications.length}</dd>
            </div>
          </dl>
        </div>

        <div className="relative shadow-xl shadow-primary/10 mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] border border-border bg-muted md:max-w-none">
          <img
            src={profile.images.hero}
            alt="Shreyansh Jaiswal working on a laptop beside a window"
            width={1000}
            height={1333}
            className="aspect-[5/4] md:aspect-[4/5] w-full object-cover object-[60%_30%]"
            fetchPriority="high"
          />
          <SignalLine />
        </div>
      </div>
    </section>
  );
}
