# Gravity

Responsive landing page for an AI-powered customer support platform, built with React, Vite and Tailwind CSS.

**Live demo:** https://gravity-sigma-two.vercel.app

![Gravity hero section](screenshots/hero.png)

## Features

- Fully responsive layout, checked on phone, tablet and desktop widths
- Page split into reusable components (Navbar, Hero, Logostrip, FeatureSection, CTA, Footer)
- A single `FeatureSection` component reused three times, driven by props
- Smooth-scrolling navigation to page sections
- Dark theme with a cyan and blue accent

## Tech stack

- React
- Vite
- Tailwind CSS

## Run locally

```bash
git clone https://github.com/snym01/gravity.git
cd gravity
npm install
npm run dev
```

## What I learned

## What I learned

- Tailwind is mobile-first: unprefixed classes apply to every screen size, and prefixes like `md:` and `lg:` add changes at wider widths. I fixed a navbar that overflowed at tablet width by moving large-screen spacing from `md:` to `lg:`.
- `background-size: cover` crops the image to fill its box, so on narrow screens I used `background-position` to keep the robot visible.
- Reusing one `FeatureSection` component with props and `.map()` replaced three copies of the same markup.
- Moving from a local dev server to a live site: a production build with Vite, GitHub for version control, and automatic deploys on Vercel.