# Nutrition & Food Science Portfolio

A polished, responsive portfolio for a food science graduate building a career in nutrition and dietetics. Built with Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui components.

## Get started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Personalize your portfolio

1. Update your name, education, contact details, social links, and current goals in `data/profile.ts`.
2. Edit the portfolio sections in `app/page.tsx`.
3. Update your ORCID iD and Medium profile URL in `data/profile.ts`.
4. Replace the hero portrait placeholder with your own licensed image when ready. Image guidance is in `public/images/README.md`.
5. Update the page title and description in `app/layout.tsx`.
6. Adjust theme colors in `app/globals.css` and component styling with Tailwind utilities in `app/page.tsx`.

## Useful commands

```bash
npm run dev       # Start the local development server
npm run lint      # Run ESLint
npm run typecheck # Check TypeScript
npm run build     # Create a production build
npm run start     # Serve the production build
```

## Project structure

```text
app/
  globals.css     # Tailwind import and design tokens
  layout.tsx      # Root layout and SEO metadata
  page.tsx        # Complete portfolio page
components/
  ui/             # shadcn/ui Button and Card primitives
data/
  profile.ts      # Editable profile and contact details
lib/
  utils.ts        # Tailwind class-name utility
public/
  images/         # Add portrait and portfolio images here
```

This is a personal portfolio template, not a medical advice or patient-care platform. Replace all placeholder content with accurate qualifications and experience before publishing.
