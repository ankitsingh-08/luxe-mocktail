import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const presenters = [
  {
    name: "Anand Singh",
    detail: "BHMCT 2nd Year",
  },
  {
    name: "Iman Patra",
    detail: "BHMCT 2nd Year",
  },
];

export function PresentedBySection() {
  return (
    <section className="relative px-4 py-20 sm:px-8 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-6xl rounded-[2.2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] px-5 py-10 backdrop-blur-2xl sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Presentation Team"
          title="Presented By"
          description="A showcase shaped around flavor, craft, and hospitality storytelling from NIHTM, NSHM Knowledge Campus, Durgapur."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.65 }}
          className="mt-8 flex justify-center sm:justify-start"
        >
          <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-3 shadow-glow">
            <img
              src="/nshm-logo.png"
              alt="NSHM Knowledge Campus logo"
              className="h-20 w-auto rounded-xl object-contain sm:h-24"
            />
          </div>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {presenters.map((presenter, index) => (
            <motion.div
              key={presenter.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
              className="rounded-[1.8rem] border border-white/10 bg-white/[0.04] p-5"
            >
              <p className="text-[10px] uppercase tracking-[0.35em] text-champagne/55">
                Presenter
              </p>
              <h3 className="mt-3 font-display text-3xl text-white">{presenter.name}</h3>
              <p className="mt-2 text-sm text-stone-300">{presenter.detail}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="rounded-[1.8rem] border border-white/10 bg-black/30 p-5 sm:p-6"
          >
            <p className="text-[10px] uppercase tracking-[0.35em] text-champagne/55">
              Institution
            </p>
            <p className="mt-3 text-lg font-semibold text-white">NIHTM</p>
            <p className="mt-2 text-sm leading-7 text-stone-300">
              NSHM Knowledge Campus, Durgapur
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-[1.8rem] border border-white/10 bg-black/30 p-5 sm:p-6"
          >
            <p className="text-[10px] uppercase tracking-[0.35em] text-champagne/55">
              Contact
            </p>
            <a
              href="tel:+919832722931"
              className="mt-3 block text-lg font-semibold text-white transition hover:text-champagne"
            >
              +91 9832722931
            </a>
            <p className="mt-4 text-[10px] uppercase tracking-[0.35em] text-champagne/55">
              Email
            </p>
            <a
              href="mailto:anandsingh.24@nshm.edu.in"
              className="mt-3 block break-all text-sm text-stone-300 transition hover:text-white"
            >
              anandsingh.24@nshm.edu.in
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
