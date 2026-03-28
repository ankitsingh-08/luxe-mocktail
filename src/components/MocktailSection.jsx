import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

function IngredientCard({ ingredient, index, accent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-4 backdrop-blur-xl"
    >
      <div
        className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at top right, ${accent}, transparent 45%)`,
        }}
      />
      <div className="relative flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-xs font-bold uppercase tracking-[0.2em] text-champagne">
          {ingredient.icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-semibold uppercase tracking-[0.22em] text-white">
              {ingredient.name}
            </h4>
            <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-champagne/90">
              {ingredient.quantity}
            </span>
          </div>
          <p className="mt-2 text-sm leading-6 text-stone-300">{ingredient.detail}</p>
        </div>
      </div>
    </motion.div>
  );
}

function FloatingLayerCard({ label, text, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.65, delay }}
      whileHover={{ x: 10 }}
      className="rounded-[1.4rem] border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl"
    >
      <p className="text-[10px] uppercase tracking-[0.35em] text-champagne/60">{label}</p>
      <p className="mt-3 text-sm leading-6 text-white/90">{text}</p>
    </motion.div>
  );
}

export function MocktailSection({ mocktail, index }) {
  const [recipeOpen, setRecipeOpen] = useState(index === 0);
  const lineItems = useMemo(
    () => [
      { label: "Flavor Profile", text: mocktail.profile },
      { label: "Story", text: mocktail.story },
      { label: "Finish & Mood", text: `${mocktail.experience} ${mocktail.mood}.` },
    ],
    [mocktail],
  );

  return (
    <section
      id={index === 0 ? "story-start" : mocktail.id}
      className="relative flex min-h-screen items-center px-4 py-16 sm:px-8 sm:py-20 lg:px-16"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1 }}
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${index === 0 ? "25% 35%" : "70% 30%"}, ${mocktail.accentSoft}, transparent 28%)`,
        }}
      />

      {Array.from({ length: 14 }).map((_, bubbleIndex) => (
        <motion.span
          key={bubbleIndex}
          className="pointer-events-none absolute rounded-full"
          style={{
            width: 10 + (bubbleIndex % 5) * 8,
            height: 10 + (bubbleIndex % 5) * 8,
            left: `${8 + bubbleIndex * 6}%`,
            bottom: "-5%",
            backgroundColor: mocktail.bubbleColor,
            boxShadow: `0 0 28px ${mocktail.bubbleColor}`,
          }}
          animate={{
            y: [0, -420 - (bubbleIndex % 4) * 60],
            x: [0, bubbleIndex % 2 === 0 ? 24 : -20, 0],
            opacity: [0, 0.55, 0],
          }}
          transition={{
            duration: 8 + (bubbleIndex % 4) * 1.4,
            repeat: Infinity,
            delay: bubbleIndex * 0.35,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: index === 0 ? -40 : 40, scale: 0.94 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-2 mx-auto aspect-[4/5] w-full max-w-[320px] sm:max-w-[420px] lg:order-1 lg:max-w-[520px]"
        >
          <motion.div
            aria-hidden="true"
            whileInView={{ scale: [0.98, 1.05, 0.98], opacity: [0.72, 0.95, 0.72] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-[10%] rounded-full blur-3xl"
            style={{ background: mocktail.imageGlow }}
          />
          <motion.div
            whileInView={{ y: [20, -8, 20] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute inset-0 rounded-[2.6rem] border border-white/10 bg-gradient-to-br ${mocktail.panelClass} ${mocktail.glowClass} backdrop-blur-2xl`}
          />
          <motion.div
            whileInView={{ y: [-10, 12, -10] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-[10%] rounded-[2.2rem] border border-white/10 backdrop-blur-xl"
            style={{ backgroundImage: mocktail.imageBlend }}
          />
          <div className="absolute inset-[11%] overflow-hidden rounded-[2rem] border border-white/10 bg-black/65 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-4">
            <div className="relative h-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/85">
              <motion.img
                src={mocktail.image}
                alt={mocktail.name}
                whileInView={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="h-full w-full object-contain object-center"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.08), transparent 18%, transparent 76%, rgba(0,0,0,0.35))",
                }}
              />
              <motion.div
                animate={{ x: ["-28%", "34%", "-28%"] }}
                transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-[15%] h-24 w-[42%] rotate-[-12deg] bg-white/12 blur-2xl"
              />
            </div>
          </div>

          {index === 1 &&
            Array.from({ length: 16 }).map((_, spiceIndex) => (
              <motion.span
                key={spiceIndex}
                className="absolute rounded-full bg-amber-200/40"
                style={{
                  width: 2 + (spiceIndex % 3),
                  height: 2 + (spiceIndex % 3),
                  left: `${12 + spiceIndex * 4.8}%`,
                  top: `${22 + (spiceIndex % 5) * 12}%`,
                }}
                animate={{
                  y: [0, 18, -8, 0],
                  opacity: [0.1, 0.7, 0.18],
                }}
                transition={{
                  duration: 4 + (spiceIndex % 4) * 0.8,
                  repeat: Infinity,
                  delay: spiceIndex * 0.2,
                }}
              />
            ))}
        </motion.div>

        <div className="relative z-10 order-1 lg:order-2">
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 }}
            className="text-[10px] font-semibold uppercase tracking-[0.32em] text-champagne/55 sm:text-xs sm:tracking-[0.45em]"
          >
            {mocktail.eyebrow}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.85, delay: 0.08 }}
            className="mt-5 font-display text-3xl leading-tight text-white sm:mt-6 sm:text-5xl lg:text-6xl"
          >
            {mocktail.name}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-5 max-w-2xl font-display text-xl italic text-champagne/90 sm:mt-6 sm:text-3xl"
          >
            {mocktail.tagline}
          </motion.p>

          <div className="mt-7 space-y-4 sm:mt-8">
            {lineItems.map((item, lineIndex) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.55 }}
                transition={{ duration: 0.75, delay: 0.18 + lineIndex * 0.1 }}
              >
                <p className="text-[11px] uppercase tracking-[0.35em] text-champagne/55">
                  {item.label}
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-stone-300 sm:text-base">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:mt-10">
            {mocktail.metrics.map((metric, metricIndex) => (
              <FloatingLayerCard
                key={metric.label}
                label={metric.label}
                text={metric.text}
                delay={0.2 + metricIndex * 0.1}
              />
            ))}
          </div>

          <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl sm:mt-10 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-champagne/55">
                  Detailed Ingredient Composition
                </p>
                <p className="mt-2 text-sm leading-6 text-stone-300">
                  Tap to reveal the full build with exact quantities and the role of each element in the glass.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRecipeOpen((current) => !current)}
                className="w-full rounded-full border border-white/10 bg-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-[0.26em] text-white transition duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-white/10 sm:w-auto sm:tracking-[0.3em]"
              >
                {recipeOpen ? "Hide Recipe" : "Reveal Recipe"}
              </button>
            </div>

            <AnimatePresence initial={false}>
              {recipeOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {mocktail.ingredients.map((ingredient, ingredientIndex) => (
                      <IngredientCard
                        key={ingredient.name}
                        ingredient={ingredient}
                        index={ingredientIndex}
                        accent={mocktail.accent}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
