import { MouseEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, MessageCircleMore } from "lucide-react";
import { Button } from "@/components/ui/button";
import portfolioData from "@/data/portfolio.json";
import photo from "@/assets/moi3.jpeg";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

const terminalLines = [
  { prompt: "whoami", output: "abdoulaye-ly — full stack / devops" },
  { prompt: "cat stack.txt", output: "spring-boot  next.js  flutter  docker  k8s" },
  { prompt: "curl -sI lynesty.com", output: "HTTP/2 200  ✓ en production" },
];

const Hero = () => {
  const { personal, experience, projects } = portfolioData;
  const currentJob = experience[0];

  const stats = [
    { value: experience.length, label: "expériences pro" },
    { value: projects.length, label: "projets réalisés" },
    { value: 1, label: "SaaS en production" },
  ];

  const socials = [
    { href: personal.github, label: "GitHub", icon: Github },
    { href: personal.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: `mailto:${personal.email}`, label: "E-mail", icon: Mail },
    { href: personal.WhatsApp, label: "WhatsApp", icon: MessageCircleMore },
  ];

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mouse-x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    event.currentTarget.style.setProperty("--mouse-y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28"
    >
      <div className="mouse-grid absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-40 left-1/4 h-[32rem] w-[32rem] rounded-full bg-primary/10 blur-3xl" />

      <div className="container relative mx-auto max-w-6xl">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
          {/* Texte */}
          <div className="min-w-0">
            <motion.div
              {...fadeUp(0)}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Actuellement chez {currentJob.company} · Dakar
            </motion.div>

            <motion.h1
              {...fadeUp(0.05)}
              className="text-5xl font-extrabold text-foreground sm:text-6xl lg:text-7xl"
            >
              {personal.name}
            </motion.h1>

            <motion.p
              {...fadeUp(0.1)}
              className="mt-3 text-2xl font-semibold text-primary sm:text-3xl"
            >
              {personal.role}
            </motion.p>

            <motion.p
              {...fadeUp(0.15)}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              Je conçois des applications web et mobiles maintenables, de l'architecture
              jusqu'au déploiement automatisé : Spring Boot, Next.js, Angular, Flutter,
              Docker, Kubernetes et CI/CD.
            </motion.p>

            <motion.div {...fadeUp(0.2)} className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="w-full shadow-elegant sm:w-auto">
                <a href="#projects">
                  Voir mes projets
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto border-primary/40 hover:border-primary hover:bg-primary/10 hover:text-primary">
                <a href="/abdoulaye_ly_fullstack.pdf" target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" />
                  Télécharger mon CV
                </a>
              </Button>
            </motion.div>

            <motion.div {...fadeUp(0.25)} className="mt-8 flex items-center gap-3">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card/60 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </motion.div>

            <motion.dl
              {...fadeUp(0.3)}
              className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-mono text-2xl font-semibold text-foreground">{stat.value}</dd>
                  <dd className="mt-1 text-xs text-muted-foreground">{stat.label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Visuel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mx-auto w-full max-w-sm lg:mr-0"
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
              <img
                src={photo}
                alt={`Photo de ${personal.name}`}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            <div className="mt-4 w-full overflow-hidden rounded-xl border border-border bg-[hsl(222_47%_8%)] font-mono text-xs text-slate-300 shadow-2xl lg:absolute lg:-bottom-12 lg:-left-24 lg:mt-0 lg:w-[22rem]">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                <span className="ml-2 text-[11px] text-slate-500">~/abdoulaye-ly</span>
              </div>
              <div className="space-y-2 p-4">
                {terminalLines.map((line) => (
                  <div key={line.prompt}>
                    <p>
                      <span className="text-primary">~ $</span> {line.prompt}
                    </p>
                    <p className="text-slate-400">{line.output}</p>
                  </div>
                ))}
                <p>
                  <span className="text-primary">~ $</span>{" "}
                  <span className="inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-primary" />
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
