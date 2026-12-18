import { describe, expect, it } from "vitest";

import { certifications, events, findProject, profile, projects } from "@/data/portfolio";
import { validateContact } from "@/lib/contact";

describe("portfolio data", () => {
  it("uses the confirmed CGPA", () => {
    expect(profile.cgpa).toBe("7.42");
  });

  it("gives every project a unique slug that can be looked up", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const project of projects) {
      expect(findProject(project.slug)?.title).toBe(project.title);
    }
    expect(findProject("does-not-exist")).toBeUndefined();
  });

  it("points every image at a file in /images", () => {
    const paths = [
      profile.images.hero,
      profile.images.about,
      ...events.map((event) => event.image),
      ...certifications.flatMap((cert) => (cert.image ? [cert.image] : [])),
    ];
    for (const path of paths) expect(path.startsWith("/images/")).toBe(true);
  });
});

describe("contact validation", () => {
  const valid = { name: "Ada", email: "ada@example.com", subject: "Hello", message: "Hi there" };

  it("accepts a complete message and trims whitespace", () => {
    const result = validateContact({ ...valid, name: "  Ada  " });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.data.name).toBe("Ada");
  });

  it("rejects an invalid email and an empty message", () => {
    const result = validateContact({ ...valid, email: "not-an-email", message: "   " });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.email).toBeDefined();
      expect(result.errors.message).toBeDefined();
    }
  });
});
