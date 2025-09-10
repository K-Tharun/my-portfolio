import fs from "fs/promises";
import path from "path";
import type { Project } from "@/lib/types";
import { ProjectCard } from "@/components/project-card";

async function loadProjects(): Promise<Project[]> {
  const dir = path.join(process.cwd(), "src", "content", "projects");
  let files: string[] = [];
  try {
    files = await fs.readdir(dir);
  } catch (err) {
    console.warn("[projects] Could not read projects directory:", err);
    return [];
  }

  const results: Project[] = [];
  await Promise.all(
    files
      .filter((f) => f.endsWith(".json"))
      .map(async (file) => {
        const full = path.join(dir, file);
        try {
          const raw = await fs.readFile(full, "utf8");
          const data = JSON.parse(raw);
          if (!data?.title || !data?.summary) {
            console.warn(`[projects] Skipping ${file}: missing title or summary`);
            return;
          }
          const project: Project = {
            title: data.title,
            summary: data.summary,
            tags: Array.isArray(data.tags) ? data.tags : [],
            links: data.links,
            highlights: Array.isArray(data.highlights) ? data.highlights : undefined,
            image: data.image,
          };
          results.push(project);
        } catch (e) {
          console.warn(`[projects] Failed to parse ${file}:`, e);
        }
      })
  );

  return results;
}

export async function ProjectsGrid({ limit, cardHeadingLevel = "h2" as const }: { limit?: number; cardHeadingLevel?: "h2" | "h3" }) {
  const projects = await loadProjects();
  const sliced = typeof limit === "number" ? projects.slice(0, limit) : projects;

  return (
    <section id="projects" className="container mx-auto max-w-6xl px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sliced.map((project) => (
          <ProjectCard key={project.title} project={project} headingLevel={cardHeadingLevel} />
        ))}
      </div>
    </section>
  );
}


