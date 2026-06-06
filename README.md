# Virender Vikram Singh — Analytics Leadership Portfolio

A production-ready executive portfolio built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and next-themes.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Customize before launch

1. Replace generalized career content in `lib/data.ts`.
2. Replace LinkedIn, GitHub, and email placeholders.
3. Add `public/virender-vikram-singh-resume.pdf`.
4. Connect `components/contact-form.tsx` to Formspree, Resend, or an API route.
5. Replace `https://virendervikramsingh.com` in metadata, sitemap, and structured data if the final domain differs.
6. Add a custom Open Graph image and reference it in `app/layout.tsx`.

## GitHub

```bash
git init
git add .
git commit -m "Build executive analytics portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## Vercel

1. Import the GitHub repository at [vercel.com/new](https://vercel.com/new).
2. Vercel detects Next.js automatically.
3. Keep the default build command (`next build`) and output settings.
4. Add the production domain.
5. Redeploy after updating metadata to use that domain.

No environment variables are required unless a contact-form provider is added.
