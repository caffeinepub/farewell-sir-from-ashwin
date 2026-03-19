import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { About } from "./components/About";
import { FinalGoodbye } from "./components/FinalGoodbye";
import { Gallery } from "./components/Gallery";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { SpecialMessage } from "./components/SpecialMessage";
import { StudentMessages } from "./components/StudentMessages";
import { ThankYou } from "./components/ThankYou";

const queryClient = new QueryClient();

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".section-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("revealed");
        }
      },
      { threshold: 0.12 },
    );
    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
  }, []);
}

function Footer() {
  const year = new Date().getFullYear();
  const utm = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;
  return (
    <footer className="bg-white border-t border-border py-10 px-6 text-center">
      <p className="font-display text-lg text-muted-foreground italic mb-2">
        “A legacy that lives on.”
      </p>
      <p className="text-sm font-medium text-foreground/80 mt-4">
        Created with ❤️ by Kabishan &amp; Ashwin
      </p>
      <p className="text-xs text-muted-foreground/60 mt-2">
        © {year}. Built with ❤️ using{" "}
        <a
          href={utm}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gold underline underline-offset-2 transition-colors"
        >
          caffeine.ai
        </a>
      </p>
    </footer>
  );
}

function FarewellApp() {
  useScrollReveal();
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <About />
        <Gallery />
        <StudentMessages />
        <SpecialMessage />
        <ThankYou />
        <FinalGoodbye />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <FarewellApp />
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
