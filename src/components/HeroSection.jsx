import { motion } from "framer-motion";

export function HeroSection() {
  const scrollToStory = () => {
    document.getElementById("story-start")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-4 py-20 sm:px-8 sm:py-16 lg:px-16">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.32em] text-champagne/80 backdrop-blur-xl sm:text-xs sm:tracking-[0.4em]"
          >
            Premium Mocktail Showcase
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mt-6 max-w-4xl font-display text-4xl leading-[0.95] text-white sm:mt-8 sm:text-6xl lg:text-8xl"
          >
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                🍃Fusion &
              </motion.span>
            </span>
            <span className="block overflow-hidden text-champagne/95">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Innovation
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75 }}
            className="mt-5 max-w-2xl text-base text-stone-300 sm:text-xl"
          >
            Where Flavor Meets Art
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.92 }}
            className="mt-6 max-w-2xl text-sm leading-7 text-stone-400 sm:text-base"
          >
            A mobile-first tasting presentation shaped around two distinctive mocktails,
            each revealing its ingredients, texture, and story through an immersive,
            premium scroll experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.08 }}
            className="mt-8 flex flex-col items-start gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <button
              type="button"
              onClick={scrollToStory}
              className="group relative w-full overflow-hidden rounded-full border border-gold/40 bg-gold/10 px-7 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-champagne transition duration-300 hover:border-gold/70 hover:bg-gold/15 sm:w-auto sm:px-8 sm:tracking-[0.28em]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100" />
              <span className="relative">Explore Creations</span>
            </button>
            <span className="text-[10px] uppercase tracking-[0.3em] text-stone-500 sm:text-xs sm:tracking-[0.4em]">
              Scroll to begin the tasting ritual
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-[4/5] w-full max-w-[360px] sm:max-w-[520px]"
        >
          <div className="absolute inset-0 rounded-[2.5rem] border border-white/10 bg-white/[0.04] backdrop-blur-2xl" />
          <div className="absolute inset-[10%] rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.02]" />
          <motion.div
            animate={{ y: [0, -18, 0], rotate: [0, 1.2, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-[14%] h-[72%] w-[54%] -translate-x-1/2 rounded-[45%_45%_18%_18%] border border-white/10 bg-gradient-to-b from-white/10 via-white/5 to-white/[0.02] shadow-[0_0_80px_rgba(255,255,255,0.06)] backdrop-blur-md"
          >
            <div className="absolute inset-x-[12%] bottom-[12%] top-[26%] overflow-hidden rounded-[42%_42%_16%_16%] border border-white/10">
              <motion.div
                animate={{ y: [0, -8, 0], scaleY: [1, 1.04, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-x-0 bottom-0 h-[72%] origin-bottom bg-[linear-gradient(180deg,rgba(241,108,145,0.95),rgba(125,15,53,0.95)_45%,rgba(69,7,20,0.98))]"
              />
              <motion.div
                animate={{ x: ["-15%", "25%", "-15%"] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-y-[38%] h-12 w-1/2 rotate-[-12deg] bg-white/10 blur-xl"
              />
              {Array.from({ length: 12 }).map((_, index) => (
                <motion.span
                  key={index}
                  className="absolute bottom-[8%] rounded-full bg-white/40"
                  style={{
                    width: 7 + (index % 4) * 2,
                    height: 7 + (index % 4) * 2,
                    left: `${12 + index * 6}%`,
                  }}
                  animate={{
                    y: [0, -115 - (index % 3) * 18],
                    opacity: [0.1, 0.9, 0],
                  }}
                  transition={{
                    duration: 3.6 + (index % 4) * 0.7,
                    repeat: Infinity,
                    delay: index * 0.22,
                    ease: "easeOut",
                  }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
