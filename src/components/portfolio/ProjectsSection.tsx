import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  ChartSpline,
  Github,
  GraduationCap,
  Hand,
  Search,
  Users,
  Wallet,
  Wifi,
  Workflow,
} from "lucide-react";
import { useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { Section } from "./Section";

const icons = new Map([
  ["saksham-ai", <Hand key="Hand" />],
  ["companybrain", <BrainCircuit key="BrainCircuit" />],
  ["digital-udhaar-khata", <BookOpen key="BookOpen" />],
  ["indian-institute", <GraduationCap key="GraduationCap" />],
  ["wifi-sentinel", <Wifi key="Wifi" />],
  ["trustway-career-guidance-crm", <Users key="Users" />],
  ["paytm-intentpay-ai", <Wallet key="Wallet" />],
  ["leadpilot", <Workflow key="Workflow" />],
]);
const categories = ["All", ...new Set(projects.map((project) => project.category))];

function ProjectCard({ project }: { project: Project }) {
  const code = project.links.find((link) => link.href.startsWith("https://github.com/"));
  return (
    <li className="group relative flex flex-col rounded-3xl border border-border bg-card p-6 motion-safe:transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 focus-within:border-primary">
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <span
          aria-hidden
          className="rounded-2xl bg-primary/10 p-3 text-primary motion-safe:transition-transform motion-safe:group-hover:-rotate-6"
        >
          {icons.get(project.slug) ?? <ChartSpline />}
        </span>
        {project.kind}
      </div>
      <h3 className="font-display mt-5 text-2xl font-semibold tracking-tight">
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="after:absolute after:inset-0 after:rounded-3xl group-hover:text-primary"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{project.tagline}</p>
      <ul className="my-5 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <li
            key={item}
            className="rounded-lg bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
          >
            {item}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-border pt-4 text-sm font-medium">
        <span aria-hidden className="inline-flex items-center gap-1 text-primary">
          View project <ArrowUpRight className="size-4" />
        </span>
        {code && (
          <a
            className="relative z-10 inline-flex items-center gap-2 hover:text-primary"
            href={code.href}
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github className="size-4" /> Code
          </a>
        )}
      </div>
    </li>
  );
}

export function ProjectsSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = projects.filter((project) => {
    const content = [
      project.title,
      project.kind,
      project.tagline,
      project.summary,
      ...project.stack,
      ...project.highlights,
    ]
      .join(" ")
      .toLowerCase();
    return (
      (category === "All" || project.category === category) &&
      terms.every((term) => content.includes(term))
    );
  });
  return (
    <Section id="projects" title="Projects">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Project category" className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className="cursor-pointer rounded-full border border-border px-4 py-2.5 text-sm font-medium hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {item}
            </button>
          ))}
        </div>
        <label className="flex w-full items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 focus-within:border-primary sm:w-80">
          <Search aria-hidden className="size-4 text-muted-foreground" />
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search by project or technology"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </label>
      </div>
      <p role="status" className="my-5 text-sm text-muted-foreground">
        {matches.length} of {projects.length} projects
      </p>
      {matches.length ? (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {matches.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </ul>
      ) : (
        <div className="rounded-3xl border border-dashed border-border p-10 text-center">
          <p>No projects match these filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-3 cursor-pointer font-medium text-primary underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </Section>
  );
}
