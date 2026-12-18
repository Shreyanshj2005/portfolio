import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";

import { PageShell } from "@/components/portfolio/PageShell";
import { findProject, profile, projects } from "@/data/portfolio";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = findProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    if (!project) return { meta: [{ title: `Project not found | ${profile.name}` }] };
    return {
      meta: [
        { title: `${project.title} | ${profile.name}` },
        { name: "description", content: project.summary },
        { property: "og:title", content: `${project.title} | ${profile.name}` },
        { property: "og:description", content: project.summary },
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <PageShell>
      <article className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 md:py-20">
        <Link
          to="/"
          hash="projects"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> All projects
        </Link>

        <p className="mt-8 text-sm text-muted-foreground">{project.kind}</p>
        <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">{project.tagline}</p>

        <p className="mt-8 text-lg leading-relaxed">{project.summary}</p>

        <h2 className="font-display mt-12 text-2xl font-semibold">What I did</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-lg leading-relaxed marker:text-primary">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2 className="font-display mt-12 text-2xl font-semibold">Built with</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border bg-secondary px-3 py-1 text-sm text-secondary-foreground"
            >
              {item}
            </li>
          ))}
        </ul>

        {project.links.length > 0 ? (
          <div className="mt-12 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                {link.label} <ExternalLink className="size-4" />
              </a>
            ))}
          </div>
        ) : null}

        {next && next.slug !== project.slug ? (
          <div className="mt-16 border-t border-border pt-8">
            <p className="text-sm text-muted-foreground">Next project</p>
            <Link
              to="/projects/$slug"
              params={{ slug: next.slug }}
              className="font-display mt-1 inline-block text-2xl font-semibold hover:text-primary"
            >
              {next.title}
            </Link>
          </div>
        ) : null}
      </article>
    </PageShell>
  );
}
