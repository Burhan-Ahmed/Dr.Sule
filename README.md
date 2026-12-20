# Nutrition & Food Science Portfolio

A polished, responsive portfolio for a food science graduate building a career in nutrition and dietetics. Built with Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui components.

## Get started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Personalize your portfolio

1. Update your name, education, contact details, social links, ORCID iD, and Medium profile URL in `data/profile.ts`.
2. Edit translated interface copy in `data/portfolio-content.en.ts` and `data/portfolio-content.tr.ts`, and update the matching components in `components/portfolio/`.
4. Replace the hero portrait placeholder with your own licensed image when ready. Image guidance is in `public/images/README.md`.
5. Update the page title and description in `app/layout.tsx`.
6. Adjust theme colors in `app/globals.css` and component styling with Tailwind utilities in `components/portfolio/`.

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
  page.tsx        # Composes the portfolio sections
components/
  portfolio/      # Header, hero, and individual content sections
  ui/             # shadcn/ui Button and Card primitives
data/
  profile.ts      # Editable profile and contact details
  portfolio-content.en.ts # English page copy
  portfolio-content.tr.ts # Turkish page copy
lib/
  utils.ts        # Tailwind class-name utility
public/
  images/         # Add portrait and portfolio images here
```

This portfolio presents personal education, interests, and research; it is not medical advice or a patient-care platform. Review qualifications and project details before publishing.
