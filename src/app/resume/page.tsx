import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Resume | Tharun Kammavarambatti",
  description: "Download Tharun Kammavarambatti's resume (PDF).",
};

export default function ResumePage() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-12 space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Resume</h1>
        <p className="text-muted-foreground">Download the latest copy of my resume.</p>
      </header>

      <div className="flex items-center gap-4">
        <Button asChild size="lg">
          <Link href="/resume.pdf" target="_blank" rel="noreferrer">Download PDF</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Contact me</Link>
        </Button>
      </div>

    </div>
  );
}





