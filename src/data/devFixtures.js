// Dev-only stress data. Add ?data=worst or ?data=one to the dev-server URL
// (npm run dev) to swap the real content for worst-case content. The fixtures
// replace the exported arrays in place, so every component reads them through
// its normal import. Production builds drop this whole block.
import { timeline, campus, programs } from './content.js'

export const DATA_MODES = ['demo', 'worst', 'one']

export const dataMode = import.meta.env.DEV
  ? (DATA_MODES.includes(new URLSearchParams(location.search).get('data')) ? new URLSearchParams(location.search).get('data') : 'demo')
  : 'demo'

const replace = (arr, next) => arr.splice(0, arr.length, ...next)
const missing = `${import.meta.env.BASE_URL}photos/does-not-exist.webp`

if (import.meta.env.DEV && dataMode === 'worst') {
  const t = timeline.map((m) => ({ ...m, img: m.img && { ...m.img } }))
  // 1. Longest realistic caption: a full archive label with street corner and year.
  t[0].img.caption = 'Instituto de Manila on Calle Real corner Calle Anda, Intramuros, photographed shortly after the founding by five young Filipinos led by Dr. Apolinario G. de los Santos, 1913'
  // 2. Long title, as written on an official page.
  t[1].title = 'Elementary and High School Department opens in Binondo (Academic Year 1914–1915)'
  // 3. A photo URL that 404s (file renamed on the server).
  t[2].img.src = missing
  // 4. A milestone with no photo at all.
  delete t[3].img
  // 5. Portrait with a long name and post-nominals.
  t[5].img.caption = 'Dr. Mariano Villanueva de los Santos, LL.B., LL.D. (honoris causa), President and Chief Academic Officer, 1927–1959'
  replace(timeline, t)

  const c = campus.map((s) => ({ ...s }))
  c[0].title = 'Dr. Mariano V. de los Santos Memorial Hall and Administration Building (Main Campus, Sampaloc)'
  c[1].src = missing
  c[3].title = 'Library'
  c[4].group = 'Buildings and grounds of the Basic Education Department'
  replace(campus, c)

  const u = programs.find((p) => p.level === 'Undergraduate')
  u.items = ['College of Hospitality Management and School of Foreign Service (Bachelor of Science in Tourism Management)', ...u.items.slice(1)]
  const b = programs.find((p) => p.level === 'Basic Education')
  b.figure = { ...b.figure, src: missing }
}

if (import.meta.env.DEV && dataMode === 'one') {
  replace(timeline, [timeline[0]])
  replace(campus, [campus.find((s) => s.group === 'Student life')])
  programs.forEach((p) => { p.items = p.items.slice(0, 1) })
}
