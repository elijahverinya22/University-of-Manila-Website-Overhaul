import { programs } from './content.js'
import { colleges } from './colleges.js'

// UM publishes some seven-digit numbers. Keep those as printed in the directory.

// Source: UM Contact > Office Directory. Campus location and published lines.
export const offices = [
  ['Registrar, Scholarships & Records','Ground floor, Annex Building','5310-0247 / 5310-0177','Enrollment, transcripts, transfer documents, financial aid'],
  ['Accounting & Finance','Ground floor, Annex Building','5310-9627','Tuition, payments and fees'],
  ['Student Affairs','1st floor, Noli-Fili Building','735-5256','Student life and community extension'],
  ['Computer Science & Information Technology','3rd floor, ABE Building','733-5603 / 735-5256','Computing'],
  ['Business Administration & Accountancy','4th floor, Noli-Fili Building','734-9678','Business'],
  ['Engineering','3rd floor, Annex Building','735-5085','Engineering'],
  ['Graduate Studies','Ground floor, Noli-Fili Building','735-5256','Master’s and doctoral programs'],
  ['Elementary & High School','Ground floor, High School and Elementary Building','735-8766','Principal’s office'],
  ['College of Law','2nd floor, ABE Building','735-5102','Law'],
  ['Criminology','2nd floor, Noli-Fili Building','848-8101','Criminology'],
  ['Education & Research','2nd floor, Noli-Fili Building','735-5256','Teacher education and research'],
  ['Liberal Arts','2nd floor, Noli-Fili Building','735-5256','Liberal arts'],
  ['Hotel & Restaurant Management','Acatour Cafe, Dr. Ma. Corazon Ramona De Los Santos Building','735-5094 / 735-5256','Hospitality'],
  ['Library & Museum','2nd floor, Annex Building','735-5098','Central library'],
  ['Guidance & Counselling','1st floor, Noli-Fili Building','735-5256','Student support'],
  ['Medical & Dental Clinic','1st floor, Main Building','735-5094','Campus health services'],
  ['Athletics','Ground floor, New Physical Education Building','733-8766','Sports'],
  ['Alumni Affairs','Ground floor, Annex Building','735-5085','Alumni membership'],
].map(([title, location, phone, topic])=>({title,location,phone,topic}))

// Search aliases direct a visitor to the relevant college. They do not certify a degree title.
const fields = {
  'College of Computer Science': ['BSCS CS BScs BS Computer Science IT BSIT Information Technology programming software coding',3,'Algorithms, software design and computing systems'],
  'College of Business Administration': ['BSBA BSA BS Business Administration accountancy marketing management',4,'Organizations, markets and business decisions'],
  'College of Engineering': ['engineering technology design',5,'Applied mathematics, design and problem solving'],
  'College of Law': ['law JD legal',8,'Legal reasoning and advocacy'],
  'College of Criminology': ['BS Criminology criminal justice',9,'Criminal justice and public safety'],
  'College of Education': ['education teaching BSED BEED',10,'Learning, teaching and classroom practice'],
  'College of Liberal Arts': ['liberal arts BA humanities',11,'Humanities, culture and communication'],
  'College of Hospitality Management': ['hotel restaurant hospitality BSHM HRM',12,'Guest services and hospitality operations'],
  'School of Foreign Service': ['diplomacy international relations',0,'Diplomacy and international relations'],
}
const degrees = ['EdD','DPA','MBA','LLM','MPA','MAEd','MA Political Science','MA History']
export const catalog = programs.flatMap(group=>group.items.map((name,index)=>{
  const graduate = group.level === 'Graduate'
  const college = group.level === 'Undergraduate'
  const [aliases, office, focus] = fields[name] ?? (graduate
    ? [degrees[index],6,name.replace(/^(Master|Doctor) of (Arts in )?/,'')]
    : ['',college ? 0 : 7, college ? name : name + ' education'])
  return {name, level:group.level, id:name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),
    office:offices[office], focus, aliases, college, graduate, note:group.note}
}))

export function matches(query, ...values) {
  const words = s => s.toLowerCase().match(/[a-z0-9]+/g) || []
  const haystack = words(values.filter(Boolean).join(' '))
  const tokens = words(query)
  return (!query.trim() || tokens.length > 0) && tokens.every(t =>
    haystack.some(w => t.length <= 2 ? w === t : w.startsWith(t)))
}
export const findPrograms = q => catalog.filter(p=>matches(q,p.name,p.level,p.aliases,p.focus))
export const officeLink = o => '#directory/' + offices.indexOf(o)
export const programLink = p => '#programs/'+p.id

export const pages = {
  top:'Home', programs:'Program Finder', colleges:'Colleges & Schools', admissions:'Admission Planner', tuition:'Tuition & Scholarships',
  events:'Academic Calendar', campus:'Campus Gallery', directory:'Office Directory', contact:'Visit & Contact',
  story:'Our History', ideals:'About Us', research:'Research', community:'Community Development', linkages:'Linkages',
  services:'Student Services', students:'Students', alumni:'Alumni', compare:'Compare Programs',
}
export const shortcuts = [
  ['programs','Explore Programs','cap','courses degrees colleges'],
  ['admissions','Admission Requirements','list','apply enrollment freshman transferee application documents'],
  ['tuition','Tuition & Scholarships','wallet','how much fees financial aid cost magkano'],
  ['events','Academic Calendar','calendar','dates schedule events test entrance examination'],
  ['services','Student Services','book','library guidance clinic health athletics alumni registrar accounting'],
  ['colleges','Colleges & Schools','hall','education engineering hospitality foreign service business accountancy criminology computer science liberal arts law graduate elementary high school'],
  ['students','Students','cap','student life campus events organizations intramurals orientation blood donation educ day foundation year-end research seminar graduation baccalaureate commencement mass'],
  ['alumni','Alumni & UMAA','hall','graduates association tracer membership'],
  ['contact','Visit Campus','pin','where is um visit contact directions map address phone email'],
  ['directory','Office Directory','hall','departments contact calls numbers'],
  ['story','Our History','hall','founding founder established 1913'],
  ['ideals','About Us','book','vision mission philosophy seal objectives core values administration quality policy campus map'],
  ['research','Research','book','research development center journal publications east asiatic studies sabile'],
  ['community','Community Development','hall','cesdev outreach extension zambales service learning reflection borces'],
  ['linkages','Linkages','hall','international partners sister schools industry ojt seemesol memberships'],
  ['campus','Campus Gallery','pin','photos buildings student life tour facilities'],
]

export const studentServices = [
  {
    officeIndex: 0,
    tag: 'Records & Aid',
    summary: 'Handles enrollment records, transcripts of record, transfer credentials, cross-enrollment permits, and scholarship processing.',
    hours: 'Monday–Saturday, 8:00 AM–5:00 PM',
  },
  {
    officeIndex: 1,
    tag: 'Payments',
    summary: 'Releases pre-numbered enrollment forms and processes tuition assessments, installment plans, clearances, and other university fees.',
    hours: 'Monday–Saturday, 8:00 AM–5:00 PM',
  },
  {
    officeIndex: 2,
    tag: 'Student Life',
    summary: 'Supervises recognized clubs and organizations, student development programs, campus activities, discipline, and community extension.',
    hours: 'Monday–Saturday, 8:00 AM–5:00 PM',
  },
  {
    officeIndex: 13,
    tag: 'OPAC & Research',
    summary: 'Operates the main and satellite libraries with print collections, digital resources, and the Online Public Access Catalog (OPAC) for instruction and research.',
    hours: 'Open weekdays & Saturdays',
  },
  {
    officeIndex: 14,
    tag: 'Support & Careers',
    summary: 'Provides Appraisal (aptitude & psychological testing), Information resources, year-level Counseling, and Career Development & Placement guidance.',
    hours: 'By walk-in or appointment',
  },
  {
    officeIndex: 15,
    tag: 'Health',
    summary: 'Offers medical and dental services for students, faculty, and personnel on the ground floor of the Main Building.',
    hours: 'Monday–Saturday, 8:00 AM–5:00 PM',
  },
  {
    officeIndex: 16,
    tag: 'Sports & P.E.',
    summary: 'Coordinates the 8-unit CHED Physical Education curriculum, annual intramural games, and varsity athletics training and scholarships.',
    hours: 'New Physical Education Building',
  },
  {
    officeIndex: 17,
    tag: 'Graduates',
    summary: 'Supports the University of Manila Alumni Association (UMAA), alumni membership registration, and graduate tracer coordination.',
    hours: 'Ground floor, Annex Building',
  },
]

export const studentPrograms = [
  {
    title: 'Student Activity Program',
    body: 'Carried out through consultation with student leaders to guide class projects, recognized organizations, and campus-wide initiatives.',
  },
  {
    title: 'Physical Fitness & Athletics',
    body: 'Includes 8 units of Physical Education over four semesters (gymnastics, folk dance, rhythmic activities, sports), annual intramurals, and varsity teams supported with scholarships, allowances, and living quarters.',
  },
  {
    title: 'Religious Formation Program',
    body: 'Celebrates weekly Thursday morning masses at the University Chapel alongside community masses for every College Day and major university occasion.',
  },
  {
    title: 'Faculty–Student Consultation',
    body: 'Scheduled consultation hours supplementing classroom instruction so students can discuss academic progress or personal concerns directly with professors.',
  },
]

const evt = (file, title, alt) => ({
  src: `${import.meta.env.BASE_URL}photos/events/${file}`,
  title,
  alt: alt || title,
})

const eventSet = (label, prefix, count) =>
  Array.from({ length: count }, (_, i) => evt(`${prefix}${i + 1}.jpg`, `${label} — Photo ${i + 1}`, `${label} at the University of Manila (${i + 1} of ${count})`))

// Verbatim event descriptions from https://www.um.edu.ph/students/
export const campusEvents = [
  {
    id: 'orientation',
    title: 'Orientation',
    paragraphs: [
      'The University of Manila Orientation Program was conducted to formally welcome new students and familiarize them with the institution’s policies, programs, services, facilities, and academic expectations. The activity served as an important platform for introducing students to the University’s vision, mission, goals, and core values, as well as the various opportunities available to support their academic and personal development.',
    ],
    photos: eventSet('Orientation', 'orientation', 3),
  },
  {
    id: 'blood-donation',
    title: 'Blood Donation',
    paragraphs: [
      'The Blood Donation Campaign of the University embodies the University’s guiding principle, Patria, Scientia et Virtus (Country, Knowledge, and Virtue). It reflects Patria by encouraging members of the University community to contribute to nation-building through voluntary service and support for public health initiatives. It demonstrates Scientia by promoting awareness and understanding of the medical and humanitarian significance of blood donation. Most importantly, it exemplifies Virtus by inspiring generosity, compassion, selflessness, and a commitment to helping save lives.',
    ],
    photos: eventSet('Blood Donation', 'blood', 5),
  },
  {
    id: 'educ-day',
    title: 'Educ Day',
    paragraphs: [
      'The celebration of Educ Day at the University of Manila is a special occasion that recognizes the vital role of the College of Education in shaping competent, compassionate, and future-ready educators. It serves as a venue to honor the dedication of students, faculty, alumni, and education professionals who are committed to excellence in teaching and lifelong learning.',
      'Educ Day promotes unity, leadership, creativity, and professional growth through various academic, cultural, and community engagement activities. It also reinforces the University’s commitment to its core values of Patria, Scientia et Virtus by inspiring future educators to become responsible, knowledgeable, and ethical individuals who will contribute meaningfully to nation-building and the advancement of quality education.',
    ],
    photos: eventSet('Educ Day', 'educday', 5),
  },
  {
    id: 'foundation-day',
    title: 'Foundation Day Celebration',
    paragraphs: [
      'The Foundation Day Celebration of the University of Manila is an annual event held to commemorate the establishment of the institution and to honor its rich history, achievements, and contributions to education and society since its founding in 1913. The celebration serves as a reminder of the University’s enduring commitment to academic excellence, character formation, and community service. The celebration also serves as a venue for reflecting on the University’s journey, recognizing the contributions of its founders, leaders, educators, alumni, and stakeholders who have played vital roles in its growth and development. Through these commemorative activities, the University reaffirms its vision, mission, and commitment to producing competent, responsible, and service-oriented graduates.',
    ],
    photos: eventSet('Foundation Day Celebration', 'foundation', 5),
  },
  {
    id: 'year-end-party',
    title: 'Year-End Party',
    paragraphs: [
      'The University of Manila Year-End Celebration is an annual event that brings together administrators, faculty, staff, and members of the University community to celebrate the accomplishments, milestones, and shared successes of the year. It serves as an opportunity to express gratitude for everyone’s dedication and hard work while fostering unity, camaraderie, and school spirit.',
    ],
    photos: [
      ...eventSet('Year-End Party', 'yearend', 4),
      { src: `${import.meta.env.BASE_URL}photos/c-christmas.webp`, title: 'Year-End Party — Christmas on campus', alt: 'A large group of students posing in front of a Christmas tree and the UM seal' },
    ],
  },
  {
    id: 'research-seminar',
    title: 'Research Seminar',
    paragraphs: [
      'The University of Manila Research Seminar for Students is an academic activity designed to enhance students’ knowledge, skills, and appreciation of the research process. It provides participants with valuable insights into identifying research problems, reviewing related literature, selecting appropriate research methodologies, analyzing data, and presenting research findings. The seminar also exposes students to current trends, ethical standards, and best practices in conducting quality research across various disciplines.',
    ],
    photos: eventSet('Research Seminar', 'research', 3),
  },
  {
    id: 'intramurals',
    title: 'Intramurals',
    paragraphs: [
      'The University of Manila Intramural Celebration is one of the University’s most anticipated annual events, bringing together students, faculty, administrators, and staff in a week of sports, cultural activities, and friendly competitions. It provides an opportunity for the different colleges and departments to showcase their athletic abilities, talents, teamwork, and school pride while promoting healthy competition in a fun and inclusive environment. The celebration typically features various sporting events, cheer and dance competitions, cultural presentations, and recreational activities that encourage active participation from the entire University community.',
    ],
    photos: eventSet('Intramurals', 'intrams', 4),
  },
  {
    id: 'graduation-mass',
    title: 'Graduation Mass',
    paragraphs: [
      'Graduation Mass lies in its emphasis on faith, gratitude, humility, and service. It reminds graduates that academic success is accompanied by the responsibility to use their knowledge, skills, and values for the betterment of society. The celebration encourages them to uphold integrity, compassion, and excellence as they pursue their chosen careers and become responsible citizens. In keeping with the University of Manila’s guiding ideals of Patria, Scientia et Virtus, the Graduation Mass inspires graduates to serve the nation with competence, wisdom, and moral character.',
    ],
    photos: eventSet('Graduation Mass', 'gradmass', 2),
  },
  {
    id: 'baccalaureate-mass',
    title: 'Baccalaureate Mass',
    paragraphs: [
      'The University of Manila Baccalaureate Mass is a solemn thanksgiving celebration held in honor of the graduating students before the Commencement Exercises. It marks the culmination of their academic journey and provides an opportunity for graduates, together with University administrators, faculty members, staff, parents, and loved ones, to express gratitude for the blessings, guidance, and achievements they have received throughout their years of study.',
    ],
    photos: eventSet('Baccalaureate Mass', 'baccmass', 3),
  },
  {
    id: 'commencement-exercises',
    title: 'Commencement Exercises',
    paragraphs: [
      'The University of Manila Commencement Exercises mark the formal culmination of the students’ academic journey and celebrate the successful completion of their respective degree programs. This significant milestone brings together graduates, their families, University officials, faculty members, staff, alumni, and distinguished guests to recognize the graduates’ hard work, perseverance, and academic achievements.',
    ],
    photos: [
      ...eventSet('Commencement Exercises', 'commencement', 4),
      { src: `${import.meta.env.BASE_URL}photos/c-award.webp`, title: 'Commencement Exercises — Leadership award', alt: 'A graduate receiving a medal on stage' },
    ],
  },
]

export const alumniData = {
  intro: 'The University of Manila Alumni Association (UMAA) is the primary organization of graduates and former students of the University.',
  objectives: [
    'Support the University of Manila in instilling the ideals of Patria, Scientia et Virtus — love of country, love of science, and love of virtue — in future generations.',
    'Serve as a meaningful channel through which alumni collectively pool their resources to promote excellence in education, research, and community service.',
  ],
  highlights: [
    { label: 'Founded', value: '1913', detail: 'Over a century of UM graduates in Manila and abroad' },
    { label: 'Accreditation', value: 'Level IV', detail: 'PACUCOA & ACSCU-ACI re-accredited academic programs' },
    { label: 'PRC Recognition', value: '1st Place', detail: 'Criminology Licensure Exam (Mar & Aug 2008, 20–49 examinees; 2nd Place Sep 2009)' },
  ],
}

export const admissionPolicies = [
  {
    code: '1.1',
    title: 'Entrance Examinations',
    points: [
      'Qualify through entrance examinations administered by the University Admission Office and approved by the Registrar’s Office.',
      'Submit previous academic grades; Philippine Educational Placement Test (PEPT) holders must secure clearance from the Registrar’s Office.',
      'Applicants who do not meet the cut-off for their first choice may qualify for other programs based on examination scores.',
    ],
  },
  {
    code: '1.2',
    title: 'Admission Credentials',
    points: [
      'Passing the entrance exam does not guarantee automatic admission; interviews and school recommendations are also reviewed.',
      'Submit original Form 138 (Report Card), Certificate of Good Moral Character (from Principal and Guidance Counselor), and a signed undertaking to follow university rules.',
      'Any falsified credential is grounds for immediate disqualification.',
    ],
  },
  {
    code: '1.3',
    title: 'Enrollment Guidelines',
    points: [
      'Enrollment forms are pre-numbered and released at the Accounting Office; students should register personally within the designated period (proxies discouraged).',
      'Enrollment without required prerequisites is invalid; overloads are permitted only in the last two semesters before graduation or highly meritorious cases.',
      'Continuing students present their clearance of grades and I.D. Students are considered enrolled only after fee payment and issuance of class cards. ROTC is optional.',
    ],
  },
  {
    code: '1.3.1',
    title: 'Transferees, Foreign & Cross-Enrollees',
    points: [
      'Transferees are accepted in exceptionally meritorious cases with no failing grades in credited subjects and no disciplinary refusal from prior schools.',
      'Foreign applicants interview with the President and Chief Academic Officer and present academic records plus original and photocopied passport.',
      'Cross-enrollees present a written permit from their home school and may enroll only in the specified subject(s).',
    ],
  },
]

export const additionalGrants = [
  { name: 'Madame Emiko Yamamoto Scholarship Grant', benefit: 'Full scholarship grant for students with very high grades who maintain the required average.' },
  { name: 'Faculty Graduate & Post-Graduate Grant', benefit: '100% free tuition for UM faculty members pursuing graduate or post-graduate studies.' },
  { name: 'NSC–DECS Scholarship (SYDP, PESFA)', benefit: 'Sponsored by the National Scholarship Center for qualified admitted students.' },
  { name: 'Philippine Veterans Administration (PVA) Grants', benefit: 'Sponsored by the PVA; submit PVA certification to the Admission and Accounting Offices.' },
  { name: 'Subsidy Law (P.D. 451)', benefit: 'Granted to deserving, qualified students in accordance with Presidential Decree 451.' },
  { name: 'Government Board Exam Top 10 Incentive', benefit: 'Cash incentives plus review fee rebate for graduates placing in the top 10 of their government board examination.' },
]
export function searchSite(query) {
  const clean = query.toLowerCase().replace(/\b(how|do|i|the|for|a|what|is|where|to|of|um|can|find|are|my|get)\b/g,' ').trim()
  const q = clean || query
  const results = shortcuts.filter(([id,title,,tags])=>matches(q,title,tags,pages[id])).map(([id,title])=>[title,'Quick Link','#'+id])
  if (!q.trim()) return results.slice(0,6)
  const collegeHits = colleges.filter(c=>matches(q,c.name,c.shortName,c.level,c.summary,
    ...c.units.flatMap(u=>[u.title,...u.degrees.flatMap(d=>[d.name,...(d.majors||[])])]))).map(c=>[c.name,'College Profile','#colleges/'+c.slug])
  return [...results,...collegeHits,...findPrograms(q).map(p=>[p.name,p.level,programLink(p)]),
    ...offices.filter(o=>matches(q,o.title,o.location,o.topic)).map(o=>[o.title,'Office',officeLink(o)])]
}
