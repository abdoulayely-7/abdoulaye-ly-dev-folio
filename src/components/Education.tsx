import SectionHeading from "@/components/SectionHeading";
import Timeline, { type TimelineItem } from "@/components/Timeline";
import portfolioData from "@/data/portfolio.json";

const Education = () => {
  const items: TimelineItem[] = portfolioData.education.map((edu) => ({
    id: `${edu.school}-${edu.period}`,
    period: edu.period,
    meta: edu.location,
    title: edu.degree,
    subtitle: edu.school,
    badge: edu.status,
    content: <p className="whitespace-pre-line">{edu.description}</p>,
  }));

  return (
    <section id="education" className="px-4 py-24">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading index="05" label="formation" title="Formation" />
        <Timeline items={items} />
      </div>
    </section>
  );
};

export default Education;
