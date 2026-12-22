# Ultimate Technologies

Next.js 14 (App Router) + TypeScript + Tailwind CSS.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

Edit company details in `data/site.ts` and services in `data/services.ts`.
Deploy: push to GitHub and import the repo in Vercel.

## Enquiry form and contact details
Copy `.env.example` to `.env.local` and fill it in (also add the same variables in Vercel > Settings > Environment Variables).
The form posts to `/api/enquiry`, which emails you through Resend. Without the keys it returns a clear error instead of pretending to send.
Portfolio projects live in `data/portfolio.ts`. Privacy and Terms are drafts in `app/privacy` and `app/terms`.
