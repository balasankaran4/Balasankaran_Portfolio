# Balasankaran B — portfolio

A responsive React + Vite portfolio with a scroll-led 3D introduction, project filters and details, research links, and a mailto contact form.

## Run locally

```bash
npm install
npm run dev
```

Run `npm run lint` to check the source. Create a production build with `npm run build` and preview it using `npm run preview`.

## Personal assets

- Add the original portrait at `public/images/profile.png` when available. The hero renders the transparent portrait above the neural sphere when present.
- Place the supplied resume at `public/resume/BALASANKARAN_Resume_new.pdf` to enable the resume download. The Vite config checks the PDF header. Restart Vite or rebuild after adding either asset.
- The SVG diagrams in `src/components/ProjectArt.jsx` use the project keys in `src/content.jsx`. To use screenshots, add the images to `public/images/projects/` and render the corresponding 16:9 image in `ProjectArt` for each key.
- Certification scans and volunteering photography can be placed in `public/images/certificates/` and `public/images/volunteering/`.

## Deployment

### Cloudflare Pages

Create a Pages project connected to this repository. Set build command to `npm run build` and output directory to `dist`. No server-side functions are required.

### Vercel

Import the repository into Vercel. Vite is auto-detected; use `npm run build` and `dist` as the output directory.

## Notes

The contact form validates its fields and opens the visitor’s email application. The visitor sends the message in that app. Project repository/demo links are omitted unless supplied. Fontsource provides local Outfit, Plus Jakarta Sans and JetBrains Mono fonts. The desktop story uses CSS sticky positioning, one GSAP ScrollTrigger timeline and a shared React Three Fiber canvas. Native scrolling keeps anchor navigation and browser history in sync. Small viewports and reduced motion use normal document flow.