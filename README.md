## Google Forms Alternative (Next.js + Supabase)

This repository implements the project described in `google_forms_alternative_guide.md`: a free Google Forms alternative powered by Next.js, Supabase, and Vercel.

### Features
- Public landing page with a modern form, file uploads, optimistic feedback, and Supabase-backed submission APIs.
- File upload and submission API routes that store data in Supabase Storage + Postgres.
- `/responses` admin dashboard to review submissions, uploaded files, and JSON answers.

### Prerequisites
1. Supabase project with:
   - `submissions` table (see schema in the guide).
   - Public storage bucket named `uploads`.
2. Copy `.env.example` → `.env.local` and fill in your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...
   ```
   Never expose the service role key to the browser—it's only read on the server.

### Local development
```bash
npm install
npm run dev
# open http://localhost:3000
```

Key routes:
- `/` – public form that uploads files via `/api/upload`, then posts form data to `/api/submit`.
- `/responses` – server-rendered dashboard that queries Supabase directly.

### Deployment
1. Push this repo to GitHub.
2. Create a new Vercel project from the repo.
3. Copy the same Supabase env vars into the Vercel project settings.
4. Deploy—Vercel/Next.js App Router works out of the box.

Refer back to `google_forms_alternative_guide.md` for the full narrative walkthrough of each step.
