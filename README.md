# University of Manila: interactive redesign (HCI project)

This React and Vite prototype helps visitors explore the University of Manila, compare academic options and prepare for enrollment. It is a student project for an HCI class. The university has no affiliation with the project and has not endorsed it.

## Run it

```bash
npm install --ignore-scripts
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build on http://localhost:4173
node scripts/shoot.mjs   # with preview running: desktop + mobile screenshots into docs/screenshots/
```

## Explore the prototype

Use the search icon or Ctrl/Cmd + K to find a program, office or service. The header also opens the rule-based campus assistant. The Accessibility menu stores preferences for contrast, text size and motion on this device.

| Route | Visitor task |
|---|---|
| #top | Explore the motto, photos, history and common tasks |
| #programs and #compare | Search all levels by name or abbreviation, review a listing and compare up to three options |
| #admissions | Choose an applicant type, check requirements, explore aid and print or save a plan as PDF |
| #tuition | Preview individual scholarship examples and find the accounting office |
| #directory, #services and #contact | Look up an office, find student services or get campus directions |
| #campus and #events | Filter photos, browse with arrow keys or check a sample calendar |
| #story and #ideals | Explore the interactive timeline, mission and values |

Progress, comparison selections and recent programs use local browser storage. The planner sends no documents or applications. Official links take visitors to UM for confirmation. Undergraduate listings describe schools and colleges. Search aliases help visitors locate them without promising a specific degree.

Edit the base catalog, campus information and checklist data in src/data/content.js. The office directory, aliases and search rules live in src/data/explore.js. The assistant uses src/data/assistant.js.

## Suggested HCI evaluation

Give participants the same tasks on the original website and this redesign. Alternate which version they see first. Ask them to find the computing department, identify documents for a transferee and locate the office that handles tuition payments. Record completion without help, time, wrong turns and a 1-5 ease rating for each task. Note where someone hesitates and ask what they expected to happen. Report the actual observations separately from browser checks.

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
