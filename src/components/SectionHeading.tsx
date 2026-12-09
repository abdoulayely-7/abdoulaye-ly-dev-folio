interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

const SectionHeading = ({ index, label, title, description }: SectionHeadingProps) => (
  <div className="mb-12 max-w-2xl">
    <p className="mb-3 font-mono text-sm text-primary">
      {index}. <span className="text-muted-foreground">{label}</span>
    </p>
    <h2 className="text-3xl font-bold text-foreground sm:text-4xl">{title}</h2>
    {description && <p className="mt-4 text-lg text-muted-foreground">{description}</p>}
  </div>
);

export default SectionHeading;
