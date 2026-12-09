import SectionHeading from "@/components/SectionHeading";
import Timeline, { type TimelineItem } from "@/components/Timeline";
import portfolioData from "@/data/portfolio.json";

const Experience = () => {
  const items: TimelineItem[] = portfolioData.experience.map((exp) => ({
    id: `${exp.company}-${exp.period}`,
    period: exp.period,
    meta: exp.duration,
    title: exp.title,
    subtitle: exp.company,
    badge: exp.period.includes("Présent") ? "en cours" : undefined,
    content: (
      <>
        <p>{exp.description}</p>
        <ul className="mt-3 space-y-1.5">
          {exp.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5 text-foreground/90">
              <span className="select-none font-mono text-primary">→</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  }));

  return (
    <section id="experience" className="border-y border-border bg-card/30 px-4 py-24">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading index="04" label="expérience" title="Parcours professionnel" />
        <Timeline items={items} />
      </div>
    </section>
  );
};

export default Experience;
