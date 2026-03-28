import { motion } from "framer-motion";

export function ClosingSection() {
  return (
    <section className="relative px-6 pb-20 pt-10 sm:px-10 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.8 }}
        className="mx-auto flex max-w-5xl flex-col items-center rounded-[2.4rem] border border-white/10 bg-white/[0.04] px-6 py-14 text-center backdrop-blur-2xl sm:px-10"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.45em] text-champagne/55">
          Final Impression
        </span>
        <h3 className="mt-6 max-w-3xl font-display text-4xl leading-tight text-white sm:text-5xl">
          Crafted for a memorable presentation from first glance to final sip.
        </h3>
        <p className="mt-6 max-w-2xl text-sm leading-7 text-stone-300 sm:text-base">
          Fusion & Innovation now centers your two signature creations, detailed
          composition, and presenter identity in a format that feels polished on both
          desktop and smartphone screens.
        </p>
        <a
          href="#"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="mt-10 rounded-full border border-gold/40 bg-gold/10 px-8 py-4 text-xs font-semibold uppercase tracking-[0.32em] text-champagne transition duration-300 hover:-translate-y-1 hover:border-gold/70 hover:bg-gold/15"
        >
          Return to the Opening Scene
        </a>
      </motion.div>
    </section>
  );
}
