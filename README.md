# Shivam Jain — Creative Portfolio Website

A modern, responsive personal creative portfolio website built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Quick Commands

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check & build production bundle to dist/
npm run preview  # Preview the production build locally
```

## How to Add Your Projects (Images & Videos)

The **My Work** gallery starts with clean category slots (no fake client projects). Adding your real work takes two steps:

1. Place your image or video file inside `public/projects/` (for example: `public/projects/shop-poster.jpg` or `public/projects/reel-edit.mp4`).
2. Add a matching item to the `PROJECTS` array in `src/data/projects.ts`:

```ts
{
  id: 'shop-poster-1',
  title: 'Festival Offer Poster',
  category: 'business-posters', // 'video-editing' | 'image-editing' | 'business-posters' | 'youtube-thumbnails'
  mediaType: 'image',           // 'image' | 'video'
  src: '/projects/shop-poster.jpg',
  description: 'Promotional poster created in Canva.',
  tools: ['Canva'],
  date: '2026',
}
```

The gallery grid, category filters, and lightbox viewer (with video controls and keyboard arrow navigation) activate automatically once at least one project is added.

## Where to Edit Personal Details

All text, email, Instagram handle, services, and tools live in one file: `src/data/site.ts`.

## Pages Included

- `/` — Home portfolio (Hero, About Me, Tools I Use, Services, My Work, Contact)
- `/privacy-policy` — Privacy Policy
- `/terms` — Terms & Conditions
