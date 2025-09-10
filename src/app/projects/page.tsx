import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/projects-grid";

export const metadata: Metadata = {
  title: "Projects | Tharun Kammavarambatti",
  description: "Selected work and side projects.",
};

export default function ProjectsPage() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-12 space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Projects</h1>
        <p className="text-muted-foreground">Selected work and side projects.</p>
      </header>
      <ProjectsGrid />
    </div>
  );
}

