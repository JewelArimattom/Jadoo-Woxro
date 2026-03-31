# Travel Agency Landing Page (Jadoo)

A modern travel-agency landing page built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Overview

This project contains a complete one-page marketing site with:

- Header navigation
- Hero section
- Services section
- Top destinations cards
- Trip booking section
- Testimonials
- Partner logos
- Newsletter subscribe area
- Footer

## Tech Stack

- Next.js 16
- React 19
- TypeScript 5
- Tailwind CSS 4
- ESLint 9

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open:

`http://localhost:3000`

## Available Scripts

- `npm run dev` - run app in development mode
- `npm run build` - create production build
- `npm run start` - start production server
- `npm run lint` - run ESLint checks

## Project Structure

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    Header.tsx
    Hero.tsx
    Services.tsx
    Destinations.tsx
    BookTrip.tsx
    Testimonials.tsx
    Logos.tsx
    Subscribe.tsx
    Footer.tsx
public/
  assets/
    images/
    icons/
```

## Fonts

Google fonts are configured in `src/app/layout.tsx` using `next/font/google`:

- Poppins
- Open Sans
- Roboto
- Volkhov
- Montserrat

## Customization

- Main page composition: `src/app/page.tsx`
- Global styles and theme variables: `src/app/globals.css`
- Section-specific UI: `src/components/*`
- Static images/icons: `public/assets/*`


