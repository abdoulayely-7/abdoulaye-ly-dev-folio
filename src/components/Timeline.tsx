import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { reveal } from "@/lib/motion";

export interface TimelineItem {
  id: string;
  period: string;
  meta?: string;
  title: string;
  subtitle: string;
  badge?: string;
  content: ReactNode;
}

/** Liste chronologique : période à gauche (monospace), contenu à droite. */
const Timeline = ({ items }: { items: TimelineItem[] }) => (
  <ol className="relative space-y-4">
    {items.map((item, index) => (
      <motion.li
        key={item.id}
        {...reveal}
        transition={{ duration: 0.5, delay: index * 0.05 }}
        className="grid gap-2 rounded-xl border border-transparent p-5 transition-colors hover:border-border hover:bg-card/60 md:grid-cols-[11rem_1fr] md:gap-8 md:p-6"
      >
        <div className="font-mono text-sm text-muted-foreground">
          <p>{item.period}</p>
          {item.meta && <p className="mt-0.5 text-xs">{item.meta}</p>}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
            {item.badge && (
              <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-[11px] text-primary">
                {item.badge}
              </span>
            )}
          </div>
          <p className="mt-0.5 font-medium text-primary">{item.subtitle}</p>
          <div className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.content}</div>
        </div>
      </motion.li>
    ))}
  </ol>
);

export default Timeline;
