import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export function SectionHeading({ eyebrow, title, subtitle, center = true }: SectionHeadingProps) {
  return (
    <div className={center ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow mb-4"
        >
          <span className="mr-3">✦</span>
          {eyebrow}
          <span className="ml-3">✦</span>
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-display text-4xl md:text-6xl leading-[1.05]"
      >
        {title.split(" ").map((w, i) => (
          <span key={i}>
            {i > 0 && " "}
            <span className={i % 2 === 1 ? "inline-block italic text-gold-shine" : "inline-block"}>
              {w}
            </span>
          </span>
        ))}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-5 text-ivory/60 text-base md:text-lg leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
      <div className="gold-hairline mt-8 mx-auto w-40" />
    </div>
  );
}
