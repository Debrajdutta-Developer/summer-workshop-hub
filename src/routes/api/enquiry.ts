import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

/**
 * POST /api/enquiry
 * Workshop enrolment enquiry endpoint.
 * - Validates payload with Zod (server-side hard guard).
 * - Returns structured 400 on validation errors, 201 on success.
 * - Persistence is mocked (logged); swap in DB write where indicated.
 */
const EnquirySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80, "Name is too long"),
  email: z.string().trim().email("Please provide a valid email address").max(160),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{10,15}$/, "Please provide a valid phone number"),
});

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export const Route = createFileRoute("/api/enquiry")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return json({ success: false, message: "Invalid JSON body" }, 400);
        }

        const parsed = EnquirySchema.safeParse(payload);
        if (!parsed.success) {
          const errors: Record<string, string> = {};
          for (const issue of parsed.error.issues) {
            const key = issue.path[0]?.toString() ?? "form";
            if (!errors[key]) errors[key] = issue.message;
          }
          return json({ success: false, message: "Validation failed", errors }, 400);
        }

        // TODO: persist parsed.data (e.g. via Supabase)
        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { error } = await supabaseAdmin.from("enquiries").insert(parsed.data);
          if (error) {
            console.error("[enquiry] db insert failed:", error);
            return json(
              { success: false, message: "Could not save your enquiry. Please try again." },
              500,
            );
          }
        } catch (e) {
          console.error("[enquiry] unexpected error:", e);
          return json({ success: false, message: "Server error. Please try again." }, 500);
        }

        return json(
          {
            success: true,
            message: "Thanks for enrolling! Our team will reach out within 24 hours.",
            data: { name: parsed.data.name },
          },
          201,
        );
      },
    },
  },
});
