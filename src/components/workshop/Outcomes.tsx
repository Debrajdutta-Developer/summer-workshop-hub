import { motion } from "framer-motion";
import { Bot, Brain, Code2, Cpu, Rocket, Trophy } from "lucide-react";

const outcomes = [
  {
    icon: Bot,
    title: "Build Real Robots",
    body: "Design and program robots that sense, think, and act using beginner-friendly hardware kits.",
  },
  {
    icon: Brain,
    title: "Train Your First AI",
    body: "Train computer-vision and text models that recognise objects, gestures, and language.",
  },
  {
    icon: Code2,
    title: "Code with Confidence",
    body: "Master Python fundamentals through projects — variables, loops, and functions become second nature.",
  },
  {
    icon: Cpu,
    title: "Understand How AI Works",
    body: "Demystify neural networks, datasets, and machine learning with kid-friendly analogies.",
  },
  {
    icon: Rocket,
    title: "Ship a Capstone Project",
    body: "Finish the workshop with a portfolio-ready AI + Robotics project of your own.",
  },
  {
    icon: Trophy,
    title: "Earn a Certificate",
    body: "Receive an industry-grade certificate to showcase achievements in school and beyond.",
  },
];

export function Outcomes() {
  return (
    <section className="bg-secondary/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">What your child will achieve</h2>
          <p className="mt-3 text-muted-foreground">
            Six tangible outcomes by the end of week four.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((o, i) => (
            <motion.div
              key={o.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="rounded-2xl border border-border/70 bg-card p-6 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]"
            >
              <div
                className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl text-white"
                style={{ background: "var(--gradient-hero)" }}
              >
                <o.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{o.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
