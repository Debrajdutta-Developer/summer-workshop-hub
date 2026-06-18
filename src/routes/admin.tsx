import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { LogOut, RefreshCw, Trash2, ShieldAlert, Inbox, Mail, Phone } from "lucide-react";

/**
 * /admin — protected dashboard listing workshop enquiries.
 * Access is enforced by RLS (only admins can SELECT) AND a client gate
 * that redirects unauthenticated users to /auth.
 */
export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard | AI & Robotics Workshop" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  notes: string | null;
  created_at: string;
};

const STATUSES = ["new", "contacted", "enrolled", "rejected"] as const;

function AdminPage() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    else setEnquiries((data ?? []) as Enquiry[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) {
        navigate({ to: "/auth" });
        return;
      }
      if (!mounted) return;
      setEmail(session.user.email ?? null);
      const { data: roleRow } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .eq("role", "admin")
        .maybeSingle();
      const admin = !!roleRow;
      setIsAdmin(admin);
      setChecking(false);
      if (admin) load();
    })();
    return () => {
      mounted = false;
    };
  }, [navigate, load]);

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  };

  const updateStatus = async (id: string, status: string) => {
    const prev = enquiries;
    setEnquiries((rows) => rows.map((r) => (r.id === id ? { ...r, status } : r)));
    const { error } = await supabase.from("enquiries").update({ status }).eq("id", id);
    if (error) {
      toast.error(error.message);
      setEnquiries(prev);
    } else {
      toast.success("Status updated");
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this enquiry permanently?")) return;
    const { error } = await supabase.from("enquiries").delete().eq("id", id);
    if (error) return toast.error(error.message);
    setEnquiries((rows) => rows.filter((r) => r.id !== id));
    toast.success("Deleted");
  };

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-sm text-muted-foreground">Loading…</div>
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md rounded-3xl border border-border/70 bg-card p-8 text-center shadow-[var(--shadow-soft)]">
          <ShieldAlert className="mx-auto h-10 w-10 text-destructive" />
          <h1 className="mt-3 text-xl font-bold">Access restricted</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            You're signed in as <span className="font-medium">{email}</span> but this account does
            not have admin privileges.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Link to="/" className="rounded-lg border border-border px-4 py-2 text-sm">
              Home
            </Link>
            <button
              onClick={signOut}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            >
              Sign out
            </button>
          </div>
        </div>
      </main>
    );
  }

  const stats = {
    total: enquiries.length,
    new: enquiries.filter((e) => e.status === "new").length,
    enrolled: enquiries.filter((e) => e.status === "enrolled").length,
  };

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border/60 bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-lg font-bold">Workshop Admin</h1>
            <p className="text-xs text-muted-foreground">{email}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium"
            >
              View site
            </Link>
            <button
              onClick={load}
              className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-medium"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </button>
            <button
              onClick={signOut}
              className="inline-flex items-center gap-1 rounded-lg bg-destructive px-3 py-1.5 text-xs font-medium text-destructive-foreground"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="Total enquiries" value={stats.total} />
          <StatCard label="New" value={stats.new} />
          <StatCard label="Enrolled" value={stats.enrolled} />
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border/70 bg-card shadow-[var(--shadow-soft)]">
          <div className="flex items-center justify-between border-b border-border/60 px-5 py-3">
            <h2 className="text-sm font-semibold">Enquiries</h2>
            <span className="text-xs text-muted-foreground">
              {loading
                ? "Loading…"
                : `${enquiries.length} record${enquiries.length === 1 ? "" : "s"}`}
            </span>
          </div>

          {enquiries.length === 0 && !loading ? (
            <div className="flex flex-col items-center py-16 text-center">
              <Inbox className="h-10 w-10 text-muted-foreground" />
              <p className="mt-3 text-sm text-muted-foreground">No enquiries yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-sm">
                <thead className="bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Contact</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Submitted</th>
                    <th className="px-5 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {enquiries.map((e) => (
                    <tr key={e.id} className="border-t border-border/50 hover:bg-muted/20">
                      <td className="px-5 py-3 font-medium">{e.name}</td>
                      <td className="px-5 py-3">
                        <a
                          href={`mailto:${e.email}`}
                          className="flex items-center gap-1 text-xs hover:underline"
                        >
                          <Mail className="h-3 w-3" /> {e.email}
                        </a>
                        <a
                          href={`tel:${e.phone}`}
                          className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground hover:underline"
                        >
                          <Phone className="h-3 w-3" /> {e.phone}
                        </a>
                      </td>
                      <td className="px-5 py-3">
                        <select
                          value={e.status}
                          onChange={(ev) => updateStatus(e.id, ev.target.value)}
                          className="rounded-md border border-border bg-background px-2 py-1 text-xs"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-3 text-xs text-muted-foreground">
                        {new Date(e.created_at).toLocaleString()}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          onClick={() => remove(e.id)}
                          className="rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                          aria-label="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-soft)]">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
    </div>
  );
}
