export function ThankYou() {
  return (
    <section id="tribute" className="py-28 px-6 bg-background">
      <div className="max-w-2xl mx-auto text-center section-reveal">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
          Thank You ❤️
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-12">
          A Teacher’s Legacy
        </h2>
        <div className="w-16 h-0.5 bg-gold mx-auto mb-14" />
        <div className="rounded-2xl p-10 border border-border bg-card shadow-card relative overflow-hidden">
          <div className="text-4xl mb-6">🕯️</div>
          <blockquote className="font-display text-2xl md:text-3xl text-foreground leading-relaxed italic">
            “A good teacher lights a candle and never lets it go out — even from
            a thousand miles away.”
          </blockquote>
          <p className="mt-6 text-muted-foreground text-sm">
            — In honour of Vishal Sir
          </p>
        </div>
        <p className="mt-12 text-muted-foreground leading-relaxed">
          Thank you, Vishal Sir, for every red pen mark that made us better
          writers, every story that broadened our world, and every moment you
          believed in us. Your legacy lives on in every word we write, every
          sentence we speak, and every thought we dare to express.
        </p>
      </div>
    </section>
  );
}
