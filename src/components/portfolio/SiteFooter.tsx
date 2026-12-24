import { Download, Github, Linkedin, Mail } from "lucide-react";

import { navItems, profile } from "@/data/portfolio";
import { Link } from "@tanstack/react-router";

const year = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="text-sm text-muted-foreground">
            {profile.role}, {profile.location}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link to="/" hash={item.id} className="hover:text-foreground">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="flex items-center gap-3">
          <li>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Shreyansh"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border hover:bg-accent"
            >
              <Mail className="size-4" />
            </a>
          </li>
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border hover:bg-accent"
            >
              <Github className="size-4" />
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border hover:bg-accent"
            >
              <Linkedin className="size-4" />
            </a>
          </li>
          <li>
            <a
              href={profile.resume}
              download={profile.resumeFileName}
              aria-label="Download resume"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border hover:bg-accent"
            >
              <Download className="size-4" />
            </a>
          </li>
        </ul>
      </div>
      <p className="px-5 pb-8 text-center text-xs text-muted-foreground sm:px-8">
        © {year} {profile.name}
      </p>
    </footer>
  );
}
