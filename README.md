# FitnessXpod / FitPod starter

This folder wraps the supplied homepage and experts directory pages in a runnable Next.js app.

## Run locally
1. Install Node.js LTS if it is not already installed: https://nodejs.org/
2. Open this folder in VS Code.
3. Open Terminal → New Terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open http://localhost:3000

Experts directory: http://localhost:3000/experts

The source ZIP originally contained four page/style files only; the package/config files in this starter were added to make those pages runnable. This is a development preview, not a complete production platform.

## Production environment variables

Set these in the Vercel project that deploys the frontend:

- `NEXT_PUBLIC_API_URL`: the full URL of the separately deployed backend, for example `https://your-backend.vercel.app`. Do not add `/api` to the end; the frontend adds API paths itself.

Set these in the Vercel project that deploys the backend (the `server` directory):

- `SUPABASE_URL`: the Supabase project URL.
- `SUPABASE_ANON_KEY`: the Supabase anon/public key.
- `CLIENT_URL`: comma-separated frontend origins, including `https://fitnessxpod.com` and `https://www.fitnessxpod.com`. Vercel frontend deployment domains are allowed automatically by the backend.

Redeploy both Vercel projects after changing their environment variables. The Supabase URL and anon key are used by the backend; do not put Supabase keys in the frontend.

This project uses Supabase for database queries but does not implement Supabase Auth redirects. If Auth is added later, set the Supabase Site URL to `https://www.fitnessxpod.com` and add `https://www.fitnessxpod.com/**` and `https://fitnessxpod.com/**` to the Auth Redirect URLs (plus any Vercel preview URLs needed for testing).
