import { forwardRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

/**
 * RegistrationForm — client-validated enrolment form.
 * Mirrors the Zod schema enforced by POST /api/enquiry.
 */
const FormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  email: z
    .string()
    .trim()
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{10,15}$/, "Please enter a valid phone number"),
});
type FormValues = z.infer<typeof FormSchema>;

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

const Field = forwardRef<HTMLInputElement, FieldProps>(({ label, error, id, ...rest }, ref) => (
  <div>
    <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
      {label}
    </label>
    <input
      id={id}
      ref={ref}
      {...rest}
      aria-invalid={!!error}
      className={`w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none transition-all focus:ring-4 focus:ring-primary/20 ${
        error ? "border-destructive focus:border-destructive" : "border-border focus:border-primary"
      }`}
    />
    {error && <p className="mt-1.5 text-xs font-medium text-destructive">{error}</p>}
  </div>
));
Field.displayName = "Field";

export function RegistrationForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    mode: "onBlur",
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as { success: boolean; message: string };
      if (!res.ok || !data.success) {
        toast.error(data.message || "Submission failed. Please try again.");
        return;
      }
      toast.success(data.message);
      setSubmitted(true);
      reset();
    } catch {
      toast.error("Network error. Please check your connection.");
    }
  };

  return (
    <section id="register" className="relative py-20 sm:py-28">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: "var(--gradient-hero)", opacity: 0.08 }}
      />
      <div className="mx-auto max-w-2xl px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Reserve your seat</h2>
          <p className="mt-3 text-muted-foreground">
            Spots are limited to 30 students per cohort. Enroll today.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-border/70 bg-card p-6 shadow-[var(--shadow-elegant)] sm:p-8"
        >
          {submitted ? (
            <div className="flex flex-col items-center py-10 text-center">
              <CheckCircle2 className="h-14 w-14 text-primary" />
              <h3 className="mt-4 text-xl font-semibold">You're in!</h3>
              <p className="mt-2 max-w-sm text-muted-foreground">
                Our team will reach out within 24 hours with payment and onboarding details.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-medium text-primary hover:underline"
              >
                Submit another enrolment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <Field
                id="name"
                label="Full name"
                placeholder="e.g. Aanya Sharma"
                error={errors.name?.message}
                {...register("name")}
              />
              <Field
                id="email"
                type="email"
                label="Email address"
                placeholder="parent@example.com"
                error={errors.email?.message}
                {...register("email")}
              />
              <Field
                id="phone"
                type="tel"
                label="Phone number"
                placeholder="+91 98765 43210"
                error={errors.phone?.message}
                {...register("phone")}
              />

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] transition-opacity disabled:cursor-not-allowed disabled:opacity-70"
                style={{ background: "var(--gradient-hero)" }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" /> Submitting…
                  </>
                ) : (
                  "Enroll Now — ₹2,999"
                )}
              </motion.button>
              <p className="text-center text-xs text-muted-foreground">
                By enrolling, you agree to be contacted about this workshop.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
