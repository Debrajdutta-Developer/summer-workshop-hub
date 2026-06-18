# Deploy to Vercel

Step-by-step guide to deploy this app to Vercel using your own Supabase project.

---

## 1. Create your Supabase project

1. Go to https://supabase.com → **New project**. Pick a region close to your users and save the database password.
2. In the new project, open **SQL Editor** → **New query**.
3. Open `supabase/migrations/schema.sql` from this repo and paste its full contents into the SQL editor. Click **Run**. This creates:
   - `app_role` enum, `user_roles`, `enquiries` tables
   - `has_role()` function + RLS policies
   - Trigger that auto-grants `admin` to the **first** user who signs up
4. **Authentication → URL Configuration**:
   - **Site URL**: `https://<your-vercel-project>.vercel.app`
   - **Redirect URLs**: add the same URL plus `https://<your-vercel-project>.vercel.app/**`
5. (Optional) **Authentication → Providers → Google**: enable and paste your Google OAuth client ID + secret.

## 2. Push this code to GitHub

1. Create a new repository on GitHub.
2. Initialize git in this directory and push the code:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git remote add origin https://github.com/your-username/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

## 3. Import the repo into Vercel

1. https://vercel.com → **Add New → Project** → pick the GitHub repo.
2. Framework preset: leave as **Other** (Vite is detected automatically).
3. Build command: `npm run build` (default).
4. Output directory: leave blank (TanStack Start writes to `.vercel/output`).
5. **Environment Variables** — add all of these for **Production**, **Preview**, and **Development**:

   | Name | Value (from Supabase → Settings → API) |
   |---|---|
   | `VITE_SUPABASE_URL` | Project URL |
   | `VITE_SUPABASE_PUBLISHABLE_KEY` | `anon` public key (JWT, starts with `eyJ`) |
   | `VITE_SUPABASE_PROJECT_ID` | the subdomain part of the URL |
   | `SUPABASE_URL` | same as `VITE_SUPABASE_URL` |
   | `SUPABASE_PUBLISHABLE_KEY` | same anon key |
   | `SUPABASE_SERVICE_ROLE_KEY` | `service_role` **secret** key |

6. Click **Deploy**. First build takes 1–2 minutes.

## 4. Create the first admin user

1. Visit `https://<your-vercel-url>/auth`.
2. Sign up with your email + password.
3. The trigger automatically grants you the `admin` role.
4. Visit `/admin` to access the enquiry dashboard.

## 5. Optional: custom domain

Vercel → Project → **Settings → Domains** → add your domain and follow the DNS instructions.
After it resolves, go back to Supabase → Authentication → URL Configuration and replace the `vercel.app` URLs with your custom domain.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| 500 on every route | Check that **all** env vars above are set in Vercel (including the non-`VITE_` ones). Redeploy after adding. |
| `Invalid login credentials` | Confirm Site URL & Redirect URLs in Supabase match your Vercel domain exactly. |
| Google OAuth `redirect_uri_mismatch` | In your Google Cloud Console OAuth client, add `https://<project-ref>.supabase.co/auth/v1/callback` to Authorized redirect URIs. |
| `Expected 3 parts in JWT` | Use the legacy `anon` JWT key (starts with `eyJ`), not the new `sb_publishable_*` format. |
| Admin page is empty after first signup | You may have signed up while the project had other users. Run in Supabase SQL editor: `INSERT INTO user_roles (user_id, role) VALUES ('<your-user-uuid>', 'admin');` |