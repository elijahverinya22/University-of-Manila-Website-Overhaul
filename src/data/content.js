// All university facts below come from www.um.edu.ph (Home, About Us, History,
// Admissions, Scholarships, Academics, Graduate School, Basic Education pages).
// Items marked `sample: true` are placeholders for the prototype and must be
// replaced with the official calendar before going live.

// Photos: every image in public/photos was downloaded from www.um.edu.ph
// (its WordPress media library) and only cropped, resized and converted to WebP.
const photo = (name) => `${import.meta.env.BASE_URL}photos/${name}.webp`
export const seal = photo('seal')

export const FOUNDED = { year: 1913, month: 9, day: 5 } // Oct 5, 1913 (month is 0-based)

export const university = {
  name: 'University of Manila',
  motto: 'Patria, Scientia et Virtus',
  trilogy: [
    { word: 'Patria', meaning: 'Love of Country' },
    { word: 'Scientia', meaning: 'Love of Science' },
    { word: 'Virtus', meaning: 'Love of Virtue' },
  ],
  founderQuote:
    'The true purpose of education is to teach us how to live rightly, to think clearly, and to serve our country and humanity well.',
  founderQuoteBy: 'Dr. Mariano V. de los Santos',
  closingLine: 'Education not only to succeed but to serve.',
  vision:
    'To impart to the future generations the University of Manila trilogy of ideals — and to make quality education accessible to all.',
  mission: [
    { letter: 'A', text: 'Anchor in the hearts of the youth the love of country, science and virtue.' },
    { letter: 'C', text: 'Create an atmosphere of academic excellence and competence.' },
    { letter: 'E', text: 'Empower the youth with modern scientific and technological skills to brave the challenges of a global society.' },
  ],
  coreValues: ['Commitment', 'Accountability', 'Integrity', 'Political Will'],
  accreditation: ['PACUCOA Level IV', 'ACSCU-ACI Level IV (re-accredited)'],
  leadership: [
    { name: 'Dr. Dave Bernar L. de los Santos', role: 'President and Chief Academic Officer' },
    { name: 'Dr. Richard D. de Leon', role: 'Chairman, Board of Trustees' },
  ],
}

export const contact = {
  address: '546 Mariano V. delos Santos Street, Sampaloc, Manila 1008, Philippines',
  phones: ['(02) 5310 9627', '(02) 5310 0180', '(02) 5310 0177'],
  mobiles: ['+63 954 402 3617', '+63 961 358 2118'],
  email: 'umnla.edu.ph@gmail.com',
  facebook: 'https://www.facebook.com/UMOFFICIAL1913',
  mapQuery: '546 Mariano V. delos Santos Street, Sampaloc, Manila',
}

// era: used for colour coding; tag: used for filter chips
export const timeline = [
  { year: 1913, date: 'October 5, 1913', tag: 'Campus', title: 'Instituto de Manila is born',
    text: 'Five young Filipinos found the Instituto de Manila in Intramuros, led by Dr. Apolinario G. de los Santos, its founder and first president.',
    img: { src: photo('t-1913'), alt: 'Two-storey stone and wood building under large trees', caption: 'Instituto de Manila, Intramuros, 1913', kind: 'photo' }, },
  { year: 1914, date: '1914', tag: 'Academics', title: 'The first classes',
    text: 'Classes begin. The Elementary and High School department, the university’s oldest unit, opens in 1914–1915 with a site in Binondo.',
    img: { src: photo('p-apolinario'), alt: 'Black-and-white portrait of Dr. Apolinario G. de los Santos', caption: 'Dr. Apolinario G. de los Santos, founder and president 1913–1927', kind: 'portrait' }, },
  { year: 1919, date: 'March 1919', tag: 'Academics', title: 'College of Law opens',
    text: 'The College of Law is established, beginning a long line of UM lawyers and public servants.',
    img: { src: photo('t-1930'), alt: 'Corner of a UM building with a tall sign listing its colleges, including the College of Law', caption: 'UM on Dr. Mariano V. delos Santos St., 1930. The sign lists the College of Law.', kind: 'photo' }, },
  { year: 1921, date: 'November 3, 1921', tag: 'Campus', title: 'Becoming a university',
    text: 'The institute is re-incorporated as the University of Manila.',
    mark: 'University of Manila', // the one phrase in this milestone that gets the scroll highlighter
    img: { src: photo('t-1921'), alt: 'Old building with a University of Manila sign', caption: 'The University of Manila on Gastambide St., Sampaloc, 1921', kind: 'photo' }, },
  { year: 1923, date: '1923', tag: 'Campus', title: 'A branch in Tondo',
    text: 'UM opens its Tondo Branch, bringing education closer to more Manileños.',
    img: { src: photo('t-1930s'), alt: 'Two-storey building behind a picket fence with a University of Manila sign', caption: 'Home Economics Building, 1930s', kind: 'photo' }, },
  { year: 1927, date: '1927', tag: 'Leadership', title: 'Mariano V. de los Santos leads',
    text: 'Dr. Mariano V. de los Santos becomes president (1927–1959), shaping the "teach us to live rightly" philosophy UM still quotes today.',
    img: { src: photo('p-mariano'), alt: 'Black-and-white portrait of Dr. Mariano V. de los Santos in academic robes', caption: 'Dr. Mariano V. de los Santos, president 1927–1959', kind: 'portrait' }, },
  { year: 1941, date: '1941', tag: 'Academics', title: 'Graduate Studies',
    text: 'The Graduate Studies department is created. Today it offers doctorates and master’s degrees in education, public administration, business, law, political science and history.',
    img: { src: photo('t-1940s'), alt: 'Two-storey art deco corner building', caption: 'College of Education Building, 1940s', kind: 'photo' }, },
  { year: 1945, date: 'December 1945', tag: 'Academics', title: 'College of Engineering',
    text: 'Right after the war, the College of Engineering opens — today home to UM ACES.',
    img: { src: photo('t-1948'), alt: 'Four-storey building with open corridors', caption: 'Arts, Business and Education (ABE) Building, 1948', kind: 'photo' }, },
  { year: 1959, date: '1959', tag: 'Leadership', title: 'Helen D. de los Santos',
    text: 'Dr. Helen D. de los Santos serves as president from 1959 to 1981.',
    img: { src: photo('p-helen'), alt: 'Black-and-white portrait of Dr. Helen D. de los Santos', caption: 'Madam Helen D. de los Santos, president 1959–1981', kind: 'portrait' }, },
  { year: 1981, date: '1981', tag: 'Leadership', title: 'Virgilio de los Santos',
    text: 'Dr. Virgilio de los Santos leads the university from 1981 to 2006.',
    img: { src: photo('p-virgilio'), alt: 'Black-and-white portrait of Dr. Virgilio de los Santos', caption: 'Dr. Virgilio de los Santos, president 1981–2006', kind: 'portrait' }, },
  { year: 2003, date: 'April 3, 2003', tag: 'Academics', title: 'A Philippine first',
    text: 'UM launches a degree in Japanese Language — the first of its kind in the Philippines.',
    img: { src: photo('t-2005'), alt: 'Five-storey building with an orange facade and an International Language School sign', caption: 'Dr. Virgilio delos Santos Bldg., 2005, home of the UM International Language School', kind: 'photo' }, },
  { year: 2006, date: '2006', tag: 'Leadership', title: 'Emily Dodson de Leon',
    text: 'Dr. Emily Dodson de Leon becomes president and serves until 2024. A scholarship for Manila public-school graduates bears her name.',
    img: { src: photo('p-emily'), alt: 'Portrait of Dr. Emily Dodson de Leon', caption: 'Dr. Emily Dodson de Leon, president 2006–2024', kind: 'portrait' }, },
  { year: 2024, date: 'September 2024', tag: 'Leadership', title: 'A new chapter',
    text: 'Dr. Dave Bernar L. de los Santos becomes President and Chief Academic Officer.',
    img: { src: photo('p-dave'), alt: 'Portrait of Dr. Dave Bernar L. de los Santos in academic robes', caption: 'Dr. Dave Bernar L. de los Santos, president since 2024', kind: 'portrait' }, },
  { year: 2026, date: 'Today', tag: 'Campus', title: 'Your chapter',
    text: 'More than a century later UM holds PACUCOA and ACSCU-ACI Level IV accreditation and celebrated its 111th Commencement Exercises. The next line of the story is yours.',
    img: { src: photo('c-commencement'), alt: 'Graduates in togas seated in a hall', caption: 'UM commencement exercises', kind: 'photo' },
    cta: true },
]

export const whyUM = [
  { title: 'Affordable quality education', text: 'Tuition of roughly ₱10,000–₱15,000 per semester for many programs, plus a long list of scholarships and discounts.' },
  { title: 'Industry-relevant programs', text: 'From Engineering and Computer Science to Hospitality, Criminology and Foreign Service.' },
  { title: 'Prime location', text: 'In the heart of Sampaloc, Manila — the University Belt, minutes from everything.' },
]

// Campus gallery. Building names come from signs in the photos or the
// file names on um.edu.ph; student-life captions describe what is shown.
export const campus = [
  { src: photo('c-main'), group: 'Buildings', title: 'Main building', alt: 'Four-storey white building with blue trim around an open courtyard' },
  { src: photo('c-memorial-hall'), group: 'Buildings', title: 'Dr. M.V. de los Santos Memorial Hall', alt: 'Concrete building with the UM seal and a Memorial Hall sign', tall: true },
  { src: photo('c-quadrangle'), group: 'Buildings', title: 'The Quadrangle', alt: 'Open quadrangle framed by classroom wings' },
  { src: photo('c-library'), group: 'Student life', title: 'Library reading corner', alt: 'Students reading on red sofas beside sunflowers' },
  { src: photo('c-basic-ed'), group: 'Buildings', title: 'Elementary, High School and Gym building', alt: 'Long cream building with large UM letters on its facade' },
  { src: photo('c-christmas'), group: 'Student life', title: 'Christmas on campus', alt: 'A large group of students posing in front of a Christmas tree and the UM seal' },
  { src: photo('c-dvs'), group: 'Buildings', title: 'Dr. Virgilio de los Santos Building', alt: 'Building with an orange and white facade and a garden in front', tall: true },
  { src: photo('c-festival'), group: 'Student life', title: 'Campus festivities', alt: 'Students cheering with green smoke and a flag in front of a crowded building' },
  { src: photo('c-award'), group: 'Student life', title: 'Leadership award, commencement', alt: 'A graduate receiving a medal on stage' },
]

export const programs = [
  { level: 'Basic Education', items: ['Elementary', 'High School'],
    note: 'UM’s oldest unit (since 1914–15), run with the College of Education in the Doña Patricia Building.',
    figure: { src: photo('c-basic-ed'), alt: 'The Elementary, High School and Gym building', caption: 'Elementary, High School and Gym building' } },
  { level: 'Undergraduate', items: [
    'College of Business Administration', 'College of Hospitality Management', 'School of Foreign Service',
    'College of Engineering', 'College of Education', 'College of Criminology',
    'College of Computer Science', 'College of Liberal Arts', 'College of Law',
  ], note: 'Colleges and schools on the Sampaloc campus.' },
  { level: 'Graduate', items: [
    'Doctor of Education', 'Doctor of Public Administration', 'Master of Business Administration',
    'Master of Laws', 'Master of Public Administration', 'Master of Arts in Education',
    'Master of Arts in Political Science', 'Master of Arts in History',
  ], note: 'Applicant records are screened for scholastic achievement.',
    figure: { emblem: true, caption: 'School of Graduate Studies' } },
]

export const admissionSteps = [
  'Online application',
  'Admission test',
  'Online assessment',
  'Personal interview',
  'Final committee decision',
]

export const applicantTypes = [
  {
    id: 'freshman', label: 'Freshman', blurb: 'Fresh from senior high school.',
    requirements: [
      'Original Form 138 (report card)',
      'Certificate of good moral character from your principal and guidance counselor',
      'Written undertaking to follow university rules, signed by you or your parent/guardian',
      'Pass the entrance exam given by the Testing Center',
      'Interview, plus recommendation from your last school',
    ],
    notes: ['Passing the exam does not by itself guarantee admission.', 'Falsified documents are grounds for disqualification.'],
  },
  {
    id: 'transferee', label: 'Transferee', blurb: 'Coming from another college.',
    requirements: [
      'Clearance from the enrolling official before taking the entrance exam',
      'No failing grade in any subject you want credited',
      'Not refused admission elsewhere for disciplinary reasons',
      'Pass the entrance exam',
      'Transfer credentials, then enroll as a new student',
    ],
    notes: ['Transfers are limited to exceptionally meritorious cases.'],
  },
  {
    id: 'foreign', label: 'Foreign student', blurb: 'Studying in Manila from abroad.',
    requirements: [
      'Initial interview with the President and Chief Academic Officer',
      'Academic records',
      'Original passport, plus a photocopy for the Registrar',
      'Payment of application and testing fees',
    ],
    notes: [],
  },
  {
    id: 'cross', label: 'Cross-enrollee', blurb: 'Taking a subject at UM only.',
    requirements: [
      'Written permit from your home school, presented to the Registrar',
      'Enroll as a new student, approved by the enrolling official',
      'Only the subject named in your permit',
    ],
    notes: [],
  },
  {
    id: 'graduate', label: 'Graduate school', blurb: 'Master’s or doctorate.',
    requirements: [
      'Submit your academic records for screening of scholastic achievement',
      'Complete the admission steps for your chosen program',
    ],
    notes: ['Ask the School of Graduate Studies for program-specific requirements.'],
  },
]

export const tuitionRange = { min: 10000, max: 15000 } // per semester, "for many programs"

// pct = tuition discount used by the estimator (null = amount not published;
// 'talent' uses the low end of its 20–50% range).
export const scholarships = [
  { id: 'val', pct: 100, q: 'I graduated valedictorian', name: 'Valedictorian scholarship', benefit: 'Free tuition for one academic year (2 semesters)' },
  { id: 'sal', pct: 100, q: 'I graduated salutatorian', name: 'Salutatorian scholarship', benefit: 'Free tuition for one semester' },
  { id: 'deleon', pct: null, q: 'I just graduated from a Manila public school with 85%+', name: 'Dr. Emily D. De Leon Scholarship Grant', benefit: 'Scholarship for financially challenged, deserving students' },
  { id: 'caritas', pct: 100, q: 'I am recommended by CARITAS', name: 'Caritas scholarship', benefit: '100% tuition discount' },
  { id: 'athlete', pct: 100, q: 'I play basketball', name: 'Athletic scholarship', benefit: 'Free tuition, allowance, board and lodging' },
  { id: 'band', pct: 100, q: 'I want to join the University Band', name: 'University Band', benefit: 'Free tuition with allowance; exempt from P.E. and ROTC' },
  { id: 'choir', pct: 30, q: 'I want to join the University Choir', name: 'University Choir', benefit: '30% tuition discount' },
  { id: 'siblings', pct: 50, q: 'I have 2+ siblings also enrolled at UM', name: 'Sibling discount', benefit: '50% for one sibling, discount for the next' },
  { id: 'afp', pct: 30, q: 'I am AFP or PNP personnel', name: 'AFP / PNP discount', benefit: '30% tuition discount' },
  { id: 'staff', pct: 100, q: 'My parent works at UM', name: 'Faculty/employee dependent', benefit: '100% tuition discount' },
  { id: 'talent', pct: 20, q: 'I have a special talent', name: 'Special talent discount', benefit: 'About 20%–50%, set by the Scholarship Committee' },
]

// Prototype calendar. Only the founding anniversary is a real fixed date.
export const events = [
  { date: '2026-12-18', title: 'Christmas Program', cat: 'Campus', sample: true },
  { date: '2026-12-21', end: '2027-01-03', title: 'Christmas Break', cat: 'Holiday', sample: true },
  { date: '2027-01-16', title: 'Entrance Examination (Batch 2)', cat: 'Admissions', sample: true },
  { date: '2027-01-30', title: 'Scholarship application deadline', cat: 'Admissions', sample: true },
  { date: '2027-02-15', end: '2027-02-19', title: 'UM ACES Engineering Week', cat: 'Campus', sample: true },
  { date: '2027-03-06', title: 'Entrance Examination (Batch 3)', cat: 'Admissions', sample: true },
  { date: '2027-04-24', title: 'Final examinations begin', cat: 'Academics', sample: true },
  { date: '2027-05-03', title: 'Summer class enrollment', cat: 'Admissions', sample: true },
  { date: '2027-06-12', title: '112th Commencement Exercises', cat: 'Academics', sample: true },
  { date: '2027-10-05', title: '114th Founding Anniversary', cat: 'Campus', sample: false },
]

export const eventCategories = ['Admissions', 'Academics', 'Campus', 'Holiday']
