# The Hariharan Gazette

Personal portfolio website for **Sanjay Hariharan**, designed as the front page of a vintage broadsheet newspaper. Built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, ready to deploy on **Vercel**.

## Edit Content Without Touching Layout

All profile details, experience, projects (including full inside-page case studies), skills, certifications, and leadership live in one typed file:

- `src/data/gazette.ts` (typed by `src/types/gazette.ts`)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Remaining `TODO` Placeholders Before Publishing

1. **Production domain**: Update `edition.siteUrl` in `src/data/gazette.ts` to your Vercel domain (used for canonical URLs, `sitemap.xml`, and `robots.txt`).
2. **Resume PDF**: Replace `public/Sanjay_Hariharan_Resume.pdf` with your final resume PDF.
3. **Project screenshots**: Replace `public/images/plate-*.png` with real screenshots or architecture diagrams.
4. **Project links**: Replace `#todo-*-repo` and `#todo-*-demo` placeholders in `src/data/gazette.ts` and remove `todo: true` on each link.
5. **WeatherGPT status**: Confirm whether WeatherGPT's status in `src/data/gazette.ts` should remain `"In progress"`.
6. **Contact form email transport**: Connect a provider (e.g., Resend or Formspree) inside `src/app/api/contact/route.ts` using environment variables. Currently the endpoint validates input, applies a honeypot check, and logs submissions server-side.
