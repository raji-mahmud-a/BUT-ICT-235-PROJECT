# Bells University of Technology — Informational Website

A redesigned informational website for **Bells University of Technology (BellsTech)**, Ota, Ogun State, Nigeria — the country's first private university of technology. Built with React, React Router, Tailwind CSS and React Icons.

## Features

- **Homepage** with an authentic-photo hero, key facts, a searchable undergraduate/postgraduate programme finder, latest news, academic colleges, campus life and research sections.
- **Academic directory** covering all seven colleges and their NUC-accredited programmes, with search and filters.
- **Admissions guide**, **Research & innovation**, **News & events** (with detail pages), **Campus life** (photo gallery with lightbox), **About** and **Contact** pages.
- **Site-wide search** (`Ctrl + K`) across colleges, programmes and news.
- **Light and dark themes** — light mode by default, with the visitor's choice saved locally.
- **Accessible** navigation, keyboard focus states, skip link and reduced-motion support.
- **SEO** metadata, Open Graph/Twitter cards, per-page JSON-LD, `robots.txt` and `sitemap.xml`.

This is an informational showcase only. Applications, fees, payments and student services are handled on the official university portal: <https://www.bellsuniversity.edu.ng/>.

## Tech stack

- React 19 + Vite
- React Router
- Tailwind CSS 4
- React Icons

## Getting started

```bash
npm install
npm run dev      # start the development server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Project structure

```
public/            static assets (authentic photography, crest, robots.txt, sitemap.xml)
src/
  components/      Navbar, Footer, Layout, PageHero, SearchModal, LightboxModal, Reveal, ThemeContext
  data/            university content: colleges, programmes, news, research, FAQs
  hooks/           useSEO, useTheme
  pages/           route-level pages
  index.css        design tokens, palette and base styles
index.html         document head, metadata and theme pre-initialisation
```
