import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

/**
 * Hero — top-of-page conversion block.
 * Animated headline + primary CTA that scrolls to #register.
 */
export function Hero() {
  const scrollToForm = () => {
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 z-0"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.28),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-20 pb-28 text-center sm:pt-28 sm:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-sm font-medium text-white backdrop-blur"
        >
          <Sparkles className="h-4 w-4" />
          Summer 2026 · Limited Seats
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl md:text-7xl"
        >
          AI & Robotics
          <br />
          <span className="text-white">Summer Workshop</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mx-auto mt-6 max-w-2xl text-base text-white/85 sm:text-lg"
        >
          A 4-week, hands-on online journey where curious minds aged 9–14 build intelligent robots,
          train their first AI models, and ship real projects.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={scrollToForm}
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-foreground shadow-[var(--shadow-elegant)] transition-shadow hover:shadow-2xl"
          >
            Enroll Now
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </motion.button>
          <a
            href="#details"
            className="text-sm font-medium text-white/90 underline-offset-4 hover:underline"
          >
            See what's included →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
