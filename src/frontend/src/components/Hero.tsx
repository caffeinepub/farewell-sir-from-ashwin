import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, oklch(0.96 0.018 220) 0%, oklch(0.90 0.022 215) 50%, oklch(0.86 0.030 210) 100%)",
      }}
    >
      <div
        className="absolute top-20 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: "oklch(0.72 0.09 68)" }}
      />
      <div
        className="absolute bottom-24 right-1/4 w-64 h-64 rounded-full opacity-10 blur-2xl"
        style={{ backgroundColor: "oklch(0.65 0.11 68)" }}
      />
      <div className="relative text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6 font-medium"
        >
          A heartfelt tribute
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.4 }}
          className="font-display text-6xl md:text-8xl lg:text-9xl font-bold text-gold uppercase leading-none tracking-tight mb-8"
        >
          Farewell,
          <br />
          <em>Vishal Sir.</em>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-lg md:text-xl text-muted-foreground font-light tracking-wide"
        >
          With love from{" "}
          <span className="text-gold font-semibold">Kabishan &amp; Ashwin</span>{" "}
          and classmates
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-12"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors"
          >
            <span>Scroll to explore</span>
            <ChevronRight size={14} className="rotate-90" />
          </a>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
