"use client";

import Image from "next/image";
import Link from "next/link";
import { ImageIcon, ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/types";

export function ProjectCard({ project, headingLevel = "h2" as const }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const HeadingTag = headingLevel;

  return (
    <article className="group rounded-2xl border border-white/10 bg-white/5 dark:bg-white/5 backdrop-blur shadow-[0_0_0_1px_rgba(255,255,255,0.04)] transition-transform hover:-translate-y-0.5 hover:border-indigo-500/40 hover:shadow-indigo-500/20">
      <div className="p-4 sm:p-5">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            width={800}
            height={500}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="w-full h-48 object-cover rounded-xl mb-4 ring-1 ring-white/10"
            priority={false}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-48 rounded-xl mb-4 flex items-center justify-center bg-muted text-muted-foreground ring-1 ring-white/10">
            <ImageIcon className="h-8 w-8" aria-hidden />
            <span className="sr-only">{project.title}</span>
          </div>
        )}

        <div className="space-y-3">
          <HeadingTag className="text-xl font-semibold leading-tight">
            {project.title}
          </HeadingTag>

          {project.tags?.length ? (
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="dark:bg-white/10">
                  {tag}
                </Badge>
              ))}
            </div>
          ) : null}

          <p className="text-sm text-muted-foreground">{project.summary}</p>

          {project.highlights?.length ? (
            <ul className="list-disc pl-5 space-y-1 text-sm">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          ) : null}

          {(project.links?.github || project.links?.demo) && (
            <div className="flex gap-2 pt-2">
              {project.links?.github && (
                <Button asChild size="sm" variant="outline">
                  <Link href={project.links.github} target="_blank" rel="noreferrer" aria-label="Open GitHub">
                    <Github className="mr-2 h-4 w-4" /> GitHub
                  </Link>
                </Button>
              )}
              {project.links?.demo && (
                <Button asChild size="sm">
                  <Link href={project.links.demo} target="_blank" rel="noreferrer" aria-label="Open live demo">
                    <ExternalLink className="mr-2 h-4 w-4" /> Live demo
                  </Link>
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}


