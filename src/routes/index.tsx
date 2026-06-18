import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Hero } from "@/components/workshop/Hero";
import { Details } from "@/components/workshop/Details";
import { Outcomes } from "@/components/workshop/Outcomes";
import { Faq } from "@/components/workshop/Faq";
import { RegistrationForm } from "@/components/workshop/RegistrationForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI & Robotics Summer Workshop for Kids 9–14 | Enroll Today" },
      {
        name: "description",
        content:
          "A 4-week online AI & Robotics workshop for children aged 9–14. Build real robots, train AI models, and earn a certificate. Starts 15 July 2026 — ₹2,999.",
      },
      { property: "og:title", content: "AI & Robotics Summer Workshop for Kids 9–14" },
      {
        property: "og:description",
        content:
          "Hands-on online workshop where children build robots and train their first AI models. Limited seats. Enroll today.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  /**
   * Landing page composition.
   * Each section is a self-contained, lazy-friendly component for clean separation.
   */
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />
      <Details />
      <Outcomes />
      <Faq />
      <RegistrationForm />
      <footer className="border-t border-border/60 py-8 text-center text-sm text-muted-foreground">
        © 2026 AI & Robotics Workshop · Crafted with care ·{" "}
        <Link to="/admin" className="hover:text-foreground hover:underline">
          Admin
        </Link>
      </footer>
    </main>
  );
}
