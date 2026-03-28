import { motion } from "framer-motion";
import { AmbientBackground } from "./components/AmbientBackground";
import { ClosingSection } from "./components/ClosingSection";
import { HeroSection } from "./components/HeroSection";
import { MocktailSection } from "./components/MocktailSection";
import { PresentedBySection } from "./components/PresentedBySection";
import { mocktails } from "./data/mocktails";

function TopNavigation() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.1 }}
      className="fixed left-1/2 top-3 z-50 w-[calc(100%-1rem)] max-w-5xl -translate-x-1/2 px-1.5 sm:top-5 sm:px-2"
    >
      <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/45 px-4 py-3 backdrop-blur-2xl sm:px-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.34em] text-champagne/65 sm:tracking-[0.45em]">
            Fusion & Innovation
          </p>
        </div>
        <div className="hidden items-center gap-6 text-xs uppercase tracking-[0.3em] text-stone-400 md:flex">
          {mocktails.map((mocktail) => (
            <a
              key={mocktail.id}
              href={`#${mocktail.id === "crimson-blush" ? "story-start" : mocktail.id}`}
              className="transition hover:text-champagne"
            >
              {mocktail.name}
            </a>
          ))}
          <a href="#presented-by" className="transition hover:text-champagne">
            Presented By
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-obsidian font-body text-white">
      <AmbientBackground />
      <TopNavigation />

      <main className="relative z-10">
        <HeroSection />
        {mocktails.map((mocktail, index) => (
          <MocktailSection key={mocktail.id} mocktail={mocktail} index={index} />
        ))}
        <div id="presented-by">
          <PresentedBySection />
        </div>
        <ClosingSection />
      </main>
    </div>
  );
}
