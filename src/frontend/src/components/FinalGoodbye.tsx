import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ConfettiCanvas } from "./ConfettiCanvas";

export function FinalGoodbye() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="goodbye"
      ref={sectionRef}
      className="relative py-40 px-6 overflow-hidden bg-navy"
    >
      <ConfettiCanvas />
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={visible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.0, ease: "easeOut" }}
        >
          <p
            className="text-xs uppercase tracking-[0.3em] mb-6"
            style={{ color: "oklch(0.72 0.09 68 / 0.7)" }}
          >
            Final Goodbye 🌟
          </p>
          <h2 className="font-display text-5xl md:text-7xl font-bold text-gold uppercase leading-tight">
            We will miss you,
            <br />
            <em>Vishal Sir!</em>
          </h2>
          <div
            className="w-20 h-0.5 mx-auto my-10"
            style={{ backgroundColor: "oklch(0.65 0.11 68 / 0.5)" }}
          />
          <p
            className="text-lg font-light"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            Until we meet again — keep soaring, keep inspiring.
          </p>
          <p className="mt-6 text-4xl">🎓✨💐</p>
        </motion.div>
      </div>
    </section>
  );
}
