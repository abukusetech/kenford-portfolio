# Kenford Abukuse Portfolio

Portfolio for Kenford Abukuse, computer engineering student at the University of the People and graphic designer.

## Stack

- React + TypeScript + Vite
- Framer Motion
- Supabase Auth, Postgres and Storage for project administration

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Add your Supabase project URL and anon/publishable key to `.env`. Without these values the public portfolio still runs with its starter project cards, but the admin publishing features remain disabled.

## Supabase setup

1. Create or use a Supabase project.
2. Open the SQL Editor and run `supabase/migrations/202612040001_portfolio_projects.sql`.
3. In Supabase Authentication, create a user for `abukusekenford@gmail.com` and set a strong password.
4. Add the project URL and anon/publishable key to `.env` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
5. Start the site and open `/admin` to sign in.
6. Upload a thumbnail, enter project details and add the destination URL. Published work appears in the horizontal project gallery.

The SQL migration restricts project changes and thumbnail uploads to the authenticated admin email. Public visitors can read published projects and thumbnails.

## Production environment

Set the same two Vite environment variables in the hosting provider's project settings, then redeploy. Never put a Supabase service-role key in a Vite environment variable or browser code.

## Portrait

Place the supplied portrait image at `public/portrait.jpg` so the sidebar, hero and social preview use the correct photograph.
