"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, Github, Cloud, Brain, Flame, Code, Palette } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const blobTransition = {
    duration: prefersReducedMotion ? 0 : 14,
    repeat: Infinity,
    repeatType: "mirror",
    ease: "easeInOut",
  };

  return (
    <section className="relative isolate overflow-hidden py-24 sm:py-32 before:absolute before:inset-0 before:bg-[radial-gradient(1000px_circle_at_50%_-20%,rgba(99,102,241,.25),transparent_60%)] before:z-[-1] after:absolute after:inset-0 after:bg-gradient-to-b after:from-transparent after:to-background after:z-[-1] [content-visibility:auto] [contain-intrinsic-size:1px_800px]">
      {/* Animated blobs */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -z-10 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl top-10 left-8 dark:mix-blend-screen will-change-transform"
            initial={{ x: 0, y: 0, opacity: 0.4 }}
            animate={{ x: 20, y: 20, opacity: 0.4 }}
            transition={blobTransition}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -z-10 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-3xl bottom-10 right-8 dark:mix-blend-screen will-change-transform"
            initial={{ x: 10, y: 0, opacity: 0.45 }}
            animate={{ x: -15, y: 15, opacity: 0.45 }}
            transition={{ ...blobTransition, duration: 18 }}
          />
        </>
      )}

      {/* 10% opacity grid pattern */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-10" style={{
        backgroundImage: `linear-gradient(to right, oklch(var(--foreground) / 0.1) 1px, transparent 1px), linear-gradient(to bottom, oklch(var(--foreground) / 0.1) 1px, transparent 1px)`,
        backgroundSize: `20px 20px`
      }} />

      <div className="relative container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-8 h-24 w-24 rounded-full ring-2 ring-indigo-500/30 shadow-lg overflow-hidden"
        >
          <Image
            src="/avatar.jpg"
            alt="Tharun Kammavarambatti"
            width={96}
            height={96}
            priority
            sizes="96px"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight fluid-h1"
        >
          Tharun Kammavarambatti
          <span className="relative block mx-auto mt-3">
            <span className="h-2 w-24 mx-auto rounded-full bg-indigo-500/50 blur-md motion-reduce:blur-none block" aria-hidden="true" />
            <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 w-24 mx-auto rounded-full bg-indigo-400/80 motion-reduce:hidden" aria-hidden="true" />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: prefersReducedMotion ? 0 : 0.3, duration: 0.6, ease: "easeOut" }}
          className="text-xl sm:text-2xl font-semibold tracking-wide text-indigo-400 mt-2"
        >
          Machine Learning Engineer
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: prefersReducedMotion ? 0 : 0.1 }}
          className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          I design, build, and deploy end‑to‑end ML systems that turn data into
          measurable impact. From model prototyping to production MLOps, I focus on
          reliability, performance, and delivering products users love.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: prefersReducedMotion ? 0 : 0.15 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2"
        >
          <Button asChild size="lg" className="gap-2 hover:translate-y-[1px] transition-transform">
            <Link href="/resume.pdf">
              Download Resume <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="lg">
            <Link href="/contact">
              <Mail className="h-4 w-4" />
              Contact
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: prefersReducedMotion ? 0 : 0.25 }}
          className="mt-8"
        >
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-8 opacity-80" aria-label="Tools I use">
            <li className="flex items-center gap-2 transition group">
              <Github aria-hidden className="h-5 w-5 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground">GitHub</span>
            </li>
            <li className="flex items-center gap-2 transition group">
              <Cloud aria-hidden className="h-5 w-5 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground">AWS</span>
            </li>
            <li className="flex items-center gap-2 transition group">
              <Brain aria-hidden className="h-5 w-5 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground">TensorFlow</span>
            </li>
            <li className="flex items-center gap-2 transition group">
              <Flame aria-hidden className="h-5 w-5 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground">PyTorch</span>
            </li>
            <li className="flex items-center gap-2 transition group">
              <Code aria-hidden className="h-5 w-5 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground">Next.js</span>
            </li>
            <li className="flex items-center gap-2 transition group">
              <Palette aria-hidden className="h-5 w-5 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100" />
              <span className="text-sm text-muted-foreground group-hover:text-foreground">Tailwind</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: prefersReducedMotion ? 0 : 0.2 }}
          className="mt-8"
        >
          <Link
            href="#projects"
            aria-label="View my projects"
            className="mt-8 inline-block text-sm underline underline-offset-4 hover:no-underline text-indigo-400"
          >
            View my work ↓
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

