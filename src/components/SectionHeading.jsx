import { motion } from "framer-motion";

export function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`flex max-w-2xl flex-col gap-4 ${alignment}`}
    >
      <span className="text-xs font-semibold uppercase tracking-[0.45em] text-champagne/60">
        {eyebrow}
      </span>
      <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      <p className="max-w-xl text-sm leading-7 text-stone-300 sm:text-base">
        {description}
      </p>
    </motion.div>
  );
}
