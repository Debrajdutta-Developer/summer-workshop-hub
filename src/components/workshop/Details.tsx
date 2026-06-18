import { motion } from "framer-motion";
import { Users, Clock, Wifi, Wallet, CalendarDays } from "lucide-react";

const items = [
  { icon: Users, label: "Age Group", value: "9–14 Years" },
  { icon: Clock, label: "Duration", value: "4 Weeks" },
  { icon: Wifi, label: "Mode", value: "Online" },
  { icon: Wallet, label: "Fee", value: "₹2,999" },
  { icon: CalendarDays, label: "Start Date", value: "15 July 2026" },
];

export function Details() {
  return (
    <section id="details" className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">Workshop at a glance</h2>
        <p className="mt-3 text-muted-foreground">Everything you need to know, in one look.</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="group rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-1"
          >
            <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <item.icon className="h-5 w-5" />
            </div>
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              {item.label}
            </div>
            <div className="mt-1 text-lg font-semibold">{item.value}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
