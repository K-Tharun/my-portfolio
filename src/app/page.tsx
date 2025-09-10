import Link from "next/link";
import Hero from "@/components/hero";
import { ProjectsGrid } from "@/components/projects-grid";

export default function Home() {
  return (
    <>
    <Hero />
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className="block w-full h-24 -mt-px"
    >
      <defs>
        <linearGradient id="hero-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#312e81" />
          <stop offset="100%" stopColor="hsl(var(--background))" />
        </linearGradient>
      </defs>
      <path
        d="M0,96L48,122.7C96,149,192,203,288,218.7C384,235,480,213,576,197.3C672,181,768,171,864,170.7C960,171,1056,181,1152,181.3C1248,181,1344,171,1392,165.3L1440,160L1440,320L0,320Z"
        fill="url(#hero-gradient)"
      />
    </svg>
    <section id="projects" className="container mx-auto max-w-6xl px-4 py-20 scroll-mt-24 md:scroll-mt-28">
      <h2 className="text-3xl font-bold mb-6">Featured Projects</h2>
      <ProjectsGrid limit={3} />
      <Link
        href="/projects"
        className="inline-block text-sm font-medium underline underline-offset-4 hover:no-underline text-indigo-400 mt-6"
        aria-label="View my projects"
      >
        View all projects →
      </Link>
    </section>
    </>
  );
}
