export function SpecialMessage() {
  return (
    <section id="special" className="py-28 px-6 bg-icy-blue-dark">
      <div className="max-w-3xl mx-auto section-reveal">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Special Message ⭐
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            From Kabishan &amp; Ashwin
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>
        <div className="bg-card rounded-3xl p-10 md:p-14 border-2 border-gold shadow-gold relative overflow-hidden">
          <div
            className="absolute top-6 left-8 font-display text-8xl opacity-20 leading-none select-none"
            aria-hidden
            style={{ color: "oklch(var(--gold))" }}
          >
            ❝
          </div>
          <div
            className="absolute bottom-6 right-8 font-display text-8xl opacity-20 leading-none select-none rotate-180"
            aria-hidden
            style={{ color: "oklch(var(--gold))" }}
          >
            ❝
          </div>
          <p className="relative text-lg md:text-xl text-foreground leading-relaxed text-center font-light">
            Dear Vishal Sir, words fall short when I try to express what you
            mean to us. You didn&apos;t just teach us English — you taught us
            how to think, how to feel, and how to express ourselves. Your
            patience, your kindness, and your passion for teaching have left a
            mark on our hearts that no distance can erase. As you move forward
            to achieve greater things, know that we will always carry your
            lessons with us. Thank you for everything, Sir. We are proud to have
            been your students.
          </p>
          <p className="relative text-center mt-8 font-display font-semibold text-xl text-gold">
            — Kabishan &amp; Ashwin
          </p>
        </div>
      </div>
    </section>
  );
}
