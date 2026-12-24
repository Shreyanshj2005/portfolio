import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { projects } from "@/data/portfolio";

vi.mock("@tanstack/react-router", () => ({ Link: "a" }));

it("combines search and category filters and clears an empty result", () => {
  render(<ProjectsSection />);
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: " FASTapi   python " } });
  expect(screen.getByRole("heading", { name: "CompanyBrain" })).toBeVisible();
  expect(screen.getByRole("status")).toHaveTextContent(`1 of ${projects.length}`);
  fireEvent.click(screen.getByRole("button", { name: "IoT" }));
  expect(screen.getByText("No projects match these filters.")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(screen.getByRole("searchbox")).toHaveValue("");
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(projects.length);
});
