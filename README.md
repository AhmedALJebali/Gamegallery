# GameGallery

A modern, responsive web application built with Next.js, Tailwind CSS, and TypeScript. GameGallery showcases trending games, team members, testimonials, news articles, and more.

## Features

- Dynamic routing with file-based structure
- Responsive layout using Tailwind CSS
- Dark mode support
- Modular and reusable components
- Semantic HTML structure
- SEO-friendly metadata
- Game showcase with statistics and testimonials

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Lucide Icons
- Swiper.js (for sliders)

## Folder Structure

```
app/
├── layout.tsx              root layout: navbar, subscribe section, footer, theme script
├── page.tsx                home page
├── _components/            home sections (hero, trending, game of the week, services, projects)
├── about/                  about page and its sections (hero, why us, about, team)
├── portfolio/              portfolio page (stats, featured games, reviews)
├── news/                   news page (hero, featured posts, post cards)
├── contact/                contact page (world map, contact details, form)
└── components/
    ├── layout/             navbar, footer, subscribe section
    └── ui/                 breadcrumb, theme toggle, coverflow carousel, see all button
data/                       all page content: games, services, team, reviews, posts, stats...
types/                      one file per data shape, re-exported from types/index.ts
hooks/                      useTheme, useImageSizes
lib/                        theme script that runs before the page paints
public/                     images and icons
```

To change text, images or list items, edit the files in `data/`. Components only render that data.

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/AhmedALJebali/Gamegallery.git
   cd Gamegallery
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Customization

- Update theme colors in `globals.css` or Tailwind config
- Add home sections under `app/_components`, and page sections under each page's `_components` folder
- Manage routing via the `app/` folder using Next.js App Router
