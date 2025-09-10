"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().min(2, "Name must be atleast 2 characters").max(80, "Name must be atmost 80 characters"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(10, "Message must be atleast 10 characters").max(2000, "Message must be atmost 2000 characters"),
  _honey: z.string().optional(),
  _timestamp: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const mountTimeRef = useRef<number>(0);

  useEffect(() => {
    mountTimeRef.current = Date.now();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "", _honey: "", _timestamp: "" },
    mode: "onBlur",
  });

  const onSubmit = async (values: FormValues) => {
    const elapsedMs = Date.now() - mountTimeRef.current;
    if (values._honey && values._honey.trim() !== "") {
      toast.error("Submission blocked (spam detected).");
      return;
    }
    if (elapsedMs < 3000) {
      toast.error("Please take a moment before submitting.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/tkammavarambatti@hawk.illinoistech.edu",
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: values.name,
            email: values.email,
            message: values.message,
            _honey: values._honey ?? "",
            _timestamp: String(mountTimeRef.current),
            _subject: "New portfolio contact",
          }),
        }
      );

      if (response.ok) {
        toast.success("Thanks! I’ll get back to you soon.");
        reset();
      } else {
        const errorText = await response.text();
        toast.error(errorText || "Something went wrong. Please try again.");
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Network error";
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-8">
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Contact</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" aria-live="polite">
            <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register("_honey")} />
            <input type="hidden" value={String(mountTimeRef.current)} {...register("_timestamp")} />

            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">Name</label>
              <Input id="name" aria-invalid={!!errors.name} placeholder="Your name" {...register("name")} />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Email</label>
              <Input id="email" type="email" aria-invalid={!!errors.email} placeholder="you@example.com" {...register("email")} />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">Message</label>
              <Textarea id="message" rows={6} aria-invalid={!!errors.message} placeholder="How can I help?" {...register("message")} />
              {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
            </div>

            <div className="pt-2">
              <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Send message"}</Button>
            </div>

            <p className="text-xs text-muted-foreground">This form uses FormSubmit. No data is stored on this site’s server.</p>
          </form>
        </CardContent>
      </Card>

      <aside className="space-y-3">
        <div>
          <h2 className="text-base font-semibold">Direct contacts</h2>
          <ul className="mt-2 space-y-2 text-sm">
            <li>
              <Link href="mailto:tkammavarambatti@hawk.illinoistech.edu" className="underline underline-offset-2">Email</Link>
            </li>
            <li>
              <Link href="https://www.linkedin.com/in/tharun-kammavarambatti" target="_blank" rel="noreferrer" className="underline underline-offset-2">LinkedIn</Link>
            </li>
            <li>
              <Link href="https://github.com/tharunkammavarambatti" target="_blank" rel="noreferrer" className="underline underline-offset-2">GitHub</Link>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}





