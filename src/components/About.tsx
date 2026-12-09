import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import portfolioData from "@/data/portfolio.json";
import { reveal } from "@/lib/motion";

const About = () => {
  const { personal, experience, education } = portfolioData;
  const currentJob = experience[0];
  const currentEducation = education[0];

  const facts = [
    { key: "localisation", value: "Dakar, Sénégal" },
    { key: "poste", value: `${currentJob.title} · ${currentJob.company}` },
    { key: "formation", value: `${currentEducation.degree} (${currentEducation.period})` },
    { key: "focus", value: "Spring Boot · Next.js · DevOps & Cloud" },
    { key: "langues", value: personal.languages.join(" · ") },
  ];

  return (
    <section id="about" className="px-4 py-24">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading index="01" label="à propos" title="Du code à la production" />

        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div {...reveal} className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>{personal.about}</p>
            <p>
              Au fil de mes projets, j'ai développé des plateformes SaaS, des API sécurisées,
              des applications mobiles Flutter et des mini apps, en mettant l'accent sur la
              qualité du code, l'expérience utilisateur et les bonnes pratiques de développement.
            </p>
            <p>
              Curieux et passionné par les nouvelles technologies, j'apprécie relever des défis
              techniques, apprendre en continu et collaborer au sein d'équipes agiles pour
              concevoir des solutions à forte valeur ajoutée.
            </p>
          </motion.div>

          <motion.div
            {...reveal}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="overflow-hidden rounded-xl border border-border bg-card"
          >
            <div className="border-b border-border px-5 py-3 font-mono text-xs text-muted-foreground">
              profil.json
            </div>
            <dl className="divide-y divide-border">
              {facts.map((fact) => (
                <div key={fact.key} className="grid grid-cols-[7.5rem_1fr] gap-4 px-5 py-3.5">
                  <dt className="font-mono text-sm text-primary">{fact.key}</dt>
                  <dd className="text-sm text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
