import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact | Tharun Kammavarambatti",
  description: "Get in touch for ML engineering roles, collaborations, or questions.",
};

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <ContactForm />
    </div>
  );
}


