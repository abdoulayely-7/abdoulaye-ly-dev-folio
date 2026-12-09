import { motion } from "framer-motion";
import { useState } from "react";
import { Check, ExternalLink, Github } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import portfolioData from "@/data/portfolio.json";
import { reveal } from "@/lib/motion";
import lynestyImage from "@/assets/projects/lynesty.jpg";

type Project = (typeof portfolioData.projects)[number];

const projectImages: Record<string, string> = {
  lynesty: lynestyImage,
};

const projectFilters = [
  { value: "all", label: "Tous" },
  { value: "fullstack", label: "Fullstack" },
  { value: "backend", label: "Backend" },
  { value: "frontend", label: "Frontend" },
  { value: "mobile", label: "Mobile" },
  { value: "devops", label: "DevOps" },
];

const MAX_STACK = 5;
const MAX_FEATURED_STACK = 12;

const ProjectLinks = ({ project }: { project: Project }) => (
  <div className="flex flex-wrap items-center gap-4">
    {project.demo && (
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
      >
        <ExternalLink className="h-4 w-4" />
        Voir le site
      </a>
    )}
    {project.github && (
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
      >
        <Github className="h-4 w-4" />
        Code source
      </a>
    )}
  </div>
);

const StackChip = ({ children }: { children: string }) => (
  <span className="rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-xs text-muted-foreground">
    {children}
  </span>
);

const FeaturedProject = ({ project }: { project: Project }) => {
  const image = project.image ? projectImages[project.image] : undefined;
  const hostname = project.demo ? new URL(project.demo).hostname : "";

  return (
    <motion.article
      {...reveal}
      className="mb-10 grid overflow-hidden rounded-2xl border border-primary/30 bg-card shadow-elegant lg:grid-cols-[1.1fr_1fr]"
    >
      {image && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center border-b border-border bg-muted/40 p-4 sm:p-6 lg:border-b-0 lg:border-r"
        >
          <div className="w-full overflow-hidden rounded-lg border border-border bg-background shadow-card">
            <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
              <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
              <span className="ml-2 font-mono text-[11px] text-muted-foreground">{hostname}</span>
            </div>
            <img
              src={image}
              alt={`Page d'accueil de ${project.title}`}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </a>
      )}

      <div className="flex flex-col p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            En production
          </span>
          <span className="text-muted-foreground">Projet personnel · {project.year}</span>
        </div>

        <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
        <p className="mt-3 text-muted-foreground">{project.description}</p>

        {project.highlights && (
          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm text-foreground/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.slice(0, MAX_FEATURED_STACK).map((tech) => (
            <StackChip key={tech}>{tech}</StackChip>
          ))}
          {project.stack.length > MAX_FEATURED_STACK && (
            <StackChip>{`+${project.stack.length - MAX_FEATURED_STACK}`}</StackChip>
          )}
        </div>

        <div className="mt-auto pt-6">
          <ProjectLinks project={project} />
        </div>
      </div>
    </motion.article>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  const visibleStack = project.stack.slice(0, MAX_STACK);
  const hiddenCount = project.stack.length - visibleStack.length;

  return (
    <motion.article
      {...reveal}
      className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-elegant"
    >
      <div className="mb-4 flex items-center justify-between font-mono text-xs text-muted-foreground">
        <span>{project.year}</span>
        <span>{project.tags.join(" · ")}</span>
      </div>

      <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
        {project.title}
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {visibleStack.map((tech) => (
          <StackChip key={tech}>{tech}</StackChip>
        ))}
        {hiddenCount > 0 && <StackChip>{`+${hiddenCount}`}</StackChip>}
      </div>

      <div className="mt-auto pt-5">
        <ProjectLinks project={project} />
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState<string>("all");

  const matchesFilter = (project: Project) => filter === "all" || project.tags.includes(filter);
  const featured = portfolioData.projects.filter((p) => p.featured && matchesFilter(p));
  const others = portfolioData.projects.filter((p) => !p.featured && matchesFilter(p));

  return (
    <section id="projects" className="px-4 py-24">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          label="projets"
          title="Ce que j'ai construit"
          description="Un produit en production, des plateformes SaaS et des API, du code à l'infrastructure."
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {projectFilters.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setFilter(item.value)}
              aria-pressed={filter === item.value}
              className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                filter === item.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {featured.map((project) => (
          <FeaturedProject key={project.id} project={project} />
        ))}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {others.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {featured.length + others.length === 0 && (
          <p className="text-center text-muted-foreground">Aucun projet dans cette catégorie pour l'instant.</p>
        )}
      </div>
    </section>
  );
};

export default Projects;
