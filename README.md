# DOOMS NIGHT — Next.js + TypeScript

GDG on Campus NSEC · 14–20 Dec 2026

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure
```
src/
  app/            layout.tsx (fonts, meta, lite-mode script) · page.tsx (assembles sections) · globals.css
  config.ts       EDIT HERE: dates, Google Form URL, GitHub URL, problems, speakers, mentors, judges, prizes, sponsors
  components/
    Overlays.tsx  FX canvas, grain, scanlines, fog, cursor, toast
    Loader.tsx  Nav.tsx  Hud.tsx  Footer.tsx
    DoomsNight.tsx  client component that boots the engine once
    sections/     Hero, About, Archive, Chronicle, Incursion, Timeline, Problems, Speakers,
                  Mentorship, Evaluation, Judges, Prizes, Sponsors, Submission, Finale
  lib/doomsNight.ts  GSAP/ScrollTrigger/Lenis scenes, Web-Audio sound, FX, countdown (imperative engine)
public/videos, public/story   media
```
Section components are static server components; the engine attaches behaviour to their DOM ids/classes,
so keep ids and class names when editing markup. `lib/doomsNight.ts` is `@ts-nocheck` (ported from the plain-JS build).
