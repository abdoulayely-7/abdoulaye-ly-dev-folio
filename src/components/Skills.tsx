import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiAmazonwebservices,
  SiAngular,
  SiAnsible,
  SiDart,
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiGithubactions,
  SiGrafana,
  SiGraphql,
  SiJavascript,
  SiJenkins,
  SiKubernetes,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPrometheus,
  SiPython,
  SiReact,
  SiSonarqube,
  SiSpringboot,
  SiSupabase,
  SiSwagger,
  SiTerraform,
  SiTraefikproxy,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbBrandAzure } from "react-icons/tb";
import SectionHeading from "@/components/SectionHeading";
import portfolioData from "@/data/portfolio.json";
import { reveal } from "@/lib/motion";

const skillIcons: Record<string, IconType> = {
  "Spring Boot": SiSpringboot,
  Java: FaJava,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  NestJS: SiNestjs,
  Laravel: SiLaravel,
  Python: SiPython,
  React: SiReact,
  Angular: SiAngular,
  Vue: SiVuedotjs,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Flutter: SiFlutter,
  Dart: SiDart,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  Supabase: SiSupabase,
  Prisma: SiPrisma,
  "Drizzle ORM": SiDrizzle,
  Firebase: SiFirebase,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  Jenkins: SiJenkins,
  "GitHub Actions": SiGithubactions,
  Terraform: SiTerraform,
  Ansible: SiAnsible,
  AWS: SiAmazonwebservices,
  "Microsoft Azure": TbBrandAzure,
  SonarQube: SiSonarqube,
  Traefik: SiTraefikproxy,
  Prometheus: SiPrometheus,
  Grafana: SiGrafana,
  Swagger: SiSwagger,
  GraphQL: SiGraphql,
};

const categories = [
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
  { id: "mobile", label: "Mobile" },
  { id: "database", label: "Bases de données" },
  { id: "devops", label: "DevOps & Cloud" },
  { id: "tools", label: "API & outils" },
];

const Skills = () => {
  const groups = categories
    .map((category) => ({
      ...category,
      skills: portfolioData.skills.filter((skill) => skill.category === category.id),
    }))
    .filter((group) => group.skills.length > 0);

  return (
    <section id="skills" className="border-y border-border bg-card/30 px-4 py-24">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          label="compétences"
          title="Ma stack"
          description="Les technologies que j'utilise au quotidien, du backend à l'infrastructure."
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => (
            <motion.div
              key={group.id}
              {...reveal}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="mb-4 font-mono text-sm text-primary">
                {group.label}
                <span className="ml-2 text-muted-foreground">({group.skills.length})</span>
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const Icon = skillIcons[skill.name];
                  return (
                    <li
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-md border border-border bg-background/60 px-2.5 py-1.5 text-sm text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                    >
                      {Icon && <Icon className="h-4 w-4 text-primary" aria-hidden="true" />}
                      {skill.name}
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
