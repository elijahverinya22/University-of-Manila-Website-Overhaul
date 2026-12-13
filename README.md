# University of Manila: interactive redesign (HCI project)

A redesign concept of www.um.edu.ph, built as a **living timeline** in a **bold editorial** style
with React and Vite. It's a student prototype made for a class requirement. It is not the official
site and is not affiliated with or endorsed by the University of Manila.

## Run it

```bash
npm install --ignore-scripts
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build on http://localhost:4173
node scripts/shoot.mjs   # with preview running: desktop + mobile screenshots into docs/screenshots/
```

## What's on the page

| Section | Interaction |
|---|---|
| Hero | Hover/tap *Patria · Scientia · Virtus* to reveal the meaning of each word; years-of-teaching counter; statue of Dr. Mariano V. de los Santos beside his quote; full-width facade photo |
| Living timeline (`Timeline.jsx`) | Sticky year and archive photo that change as you scroll, a year scrubber to time-travel, filters (Academics / Leadership / Campus) |
| Ideals (`Ideals.jsx`) | ACE mission cards, core-values marquee, "Why UM" cards that reveal as you scroll |
| Campus (`Campus.jsx`) | Photo gallery that pins in place while the page scrolls and moves sideways with it; Buildings / Student life filters and previous/next buttons |
| Programs (`Programs.jsx`) | Level tabs, college marks, and live search across all levels |
| Admissions helper (`AdmissionsHelper.jsx`) | Applicant type → requirements checklist with a progress ring (saved in localStorage) → tuition estimator with scholarship matcher |
| Events (`EventsCalendar.jsx`) | Live countdown to the next event, month calendar, category filters, agenda for each day |
| Contact (`Footer.jsx`) | Address, phone, email and an embedded map |
| Campus assistant (`Assistant.jsx`) | Floating chat with suggestion chips; rule-based answers built only from site content (`src/data/assistant.js`) |

All content lives in `src/data/content.js`. Edit that file and every section updates.

## Content sources and caveats

Facts come from um.edu.ph: Home, About Us, History, Admissions, Scholarships, Academics,
Graduate School and Basic Education pages.

- **Events are sample data** (marked `sample: true`, labelled "sample" in the UI). Only the
  Oct 5 founding anniversary is a real date. Replace them with the official academic calendar.
- **Tuition** uses the site's own figure, "approximately ₱10,000–₱15,000 per semester for many programs".
- The official site contradicts itself on a few points. This prototype uses the History page:
  - The founders are given as "five young Filipinos". The homepage says Mariano V. de los Santos "with two other men and a woman".
  - Phone numbers differ across the top bar, footer and About page. The footer numbers are used here.
  - The official footer's email link points to a different domain than the email it displays.
- Colours: deep green and paper-white come from the seal ("green and white", About Us). The brass gold accent is a design choice.
- College marks (`CollegeMark.jsx`) were drawn by the group for this prototype. Each keeps the motif of the college's emblem on um.edu.ph (pineapple, lamp, gear, columns, olive branch and so on), rebuilt on one geometric grid in the site's colours. They are not UM's official logos. Foreign Service and Law have no published emblem, so they use a globe and the scales of justice.

## Photos, copyright and fair use

**All photographs, portraits and the seal belong to the University of Manila.**
They were taken from its official website, www.um.edu.ph. The group did not take any of them
and claims no ownership of them.

- **Why they are used:** this is a non-commercial school requirement for an HCI course. The task
  was to redesign UM's existing website, so the university's own site was the only source of
  information and images. Nobody in the group studies at UM, so taking our own campus photos
  was not possible.
- **What was changed:** the images were only cropped, resized and converted to WebP. No image
  was edited to change what it shows. Captions come from the labels printed on the original
  photos or from signs visible in them.
- **Where they are listed:** every image is in `public/photos/`, and `src/data/content.js` notes
  where they came from. The page itself credits "Photos: University of Manila, um.edu.ph" and
  says in the footer that it is not the official UM website.
- **Limits on use:** the prototype is for classroom review only. Do not publish it as a public
  website, sell it, or present it as the official UM site. If it is ever shared outside the
  class, ask the University of Manila for permission first, or replace the photos with licensed
  or original ones.
- **Takedown:** if the University of Manila or any rights holder objects to how an image is
  used, it will be removed.

The same applies to the text. The facts, quotes, motto and mission statements come from
um.edu.ph and belong to the University of Manila.
