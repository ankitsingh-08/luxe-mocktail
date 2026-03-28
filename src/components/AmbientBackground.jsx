import { motion, useScroll, useTransform } from "framer-motion";

const particles = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  size: 4 + (index % 5) * 3,
  left: `${(index * 11) % 100}%`,
  duration: 9 + (index % 4) * 3,
  delay: (index % 6) * 0.6,
}));

export function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const blurY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <motion.div
        style={{ y: blurY, scale: glowScale }}
        className="absolute inset-[-15%] bg-hero-radial opacity-90"
      />
      <motion.div
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08), transparent 10%), radial-gradient(circle at 70% 25%, rgba(212,168,82,0.08), transparent 12%), radial-gradient(circle at 55% 70%, rgba(159,18,57,0.12), transparent 15%)",
          filter: "blur(18px)",
        }}
      />

      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-white/25"
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.left,
            bottom: "-10%",
            boxShadow: "0 0 18px rgba(255,255,255,0.2)",
          }}
          animate={{
            y: ["0vh", "-120vh"],
            x: [0, particle.id % 2 === 0 ? 25 : -25, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: particle.duration,
            ease: "easeInOut",
            repeat: Infinity,
            delay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}
