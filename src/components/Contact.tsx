import { motion } from "framer-motion";
import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Check, Copy, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import SectionHeading from "@/components/SectionHeading";
import portfolioData from "@/data/portfolio.json";
import { reveal } from "@/lib/motion";

interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
}

const Contact = () => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const { personal } = portfolioData;

  const links: ContactLink[] = [
    { label: "WhatsApp", value: personal.phone[0], href: personal.WhatsApp, icon: MessageCircle, external: true },
    { label: "LinkedIn", value: "Abdoulaye Ly", href: personal.linkedin, icon: Linkedin, external: true },
    ...personal.phone.map((phone) => ({
      label: "Téléphone",
      value: phone,
      href: `tel:${phone.replace(/\s/g, "")}`,
      icon: Phone,
    })),
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      toast({ title: "E-mail copié", description: personal.email });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: "Copie impossible",
        description: `Écrivez-moi directement à ${personal.email}`,
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="px-4 py-24">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          label="contact"
          title="Travaillons ensemble"
          description="Un poste, un projet ou une collaboration ? Écrivez-moi, je vous réponds rapidement."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <motion.div {...reveal} className="flex flex-col justify-between rounded-xl border border-primary/30 bg-card p-6 shadow-elegant sm:p-8">
            <div>
              <p className="font-mono text-sm text-primary">e-mail</p>
              <a
                href={`mailto:${personal.email}`}
                className="mt-2 block break-all text-2xl font-semibold text-foreground hover:text-primary sm:text-3xl"
              >
                {personal.email}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={`mailto:${personal.email}`}>
                  <Mail className="mr-2 h-4 w-4" />
                  Envoyer un e-mail
                </a>
              </Button>
              <Button size="lg" variant="outline" onClick={handleCopyEmail} className="border-primary/40 hover:border-primary hover:bg-primary/10 hover:text-primary">
                {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                {copied ? "Copié" : "Copier l'adresse"}
              </Button>
            </div>
          </motion.div>

          <motion.ul {...reveal} transition={{ duration: 0.5, delay: 0.1 }} className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
            {links.map(({ label, value, href, icon: Icon, external }) => (
              <li key={`${label}-${value}`}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-muted/40"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-xs text-muted-foreground">{label}</span>
                    <span className="block truncate text-sm font-medium text-foreground">{value}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
                </a>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;
