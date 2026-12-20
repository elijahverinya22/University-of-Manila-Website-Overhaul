// Official University of Manila institutional data sourced from:
// - https://www.um.edu.ph/aboutus/
// - https://www.um.edu.ph/research/
// - https://www.um.edu.ph/community-development/
// - https://www.um.edu.ph/linkages/

const base = import.meta.env.BASE_URL
const aboutImg = (f) => `${base}photos/about/${f}`
const collegeImg = (f) => `${base}photos/colleges/${f}`
const instImg = (f) => `${base}photos/institutional/${f}`
const linkImg = (f) => `${base}photos/linkages/${f}`

export const aboutUsData = {
  motto: 'To acquire knowledge and skills for the benefit of mankind',
  philosophy:
    '“The University of Manila Education is a dynamic process of growth and development that integrates love of country (Patria), Love of Science (Scientia) and Love of Virtue (Virtus) in every learner’s process of becoming the best Filipino citizen; and that every Filipino citizen it forms, may experience enhancement in his quality of life and live it to the fullest.”',
  sealIntro:
    'The University of Manila, as an institution of higher learning, is dedicated in upholding the trilogy of UM Ideals: Patria, Scientia et Virtus. Patria means “love of fatherland” or “country”; Scientia implies “knowledge” and “wisdom”; and Virtus means “virtues”. These ideals are symbolically embodied in The University of Manila seal.',
  sealSymbols: [
    { symbol: 'Olive Wreath', meaning: 'Symbolizes honor gained through intellectual endeavor.' },
    { symbol: 'Equilateral Triangle', meaning: 'Refers to the symbiotic-relational importance of the three Ideals.' },
    { symbol: 'Open Book', meaning: 'Symbolizes a continuous disposition towards an open-minded, scholastic structure of learning.' },
    { symbol: 'Rays from the Cross', meaning: 'Promotes an ardent desire to live life to its fullest capacities.' },
    { symbol: 'Green & White', meaning: 'Green embodies fresh and innovative approaches in the search for applicable methods in life; white expresses purity and nobility of thoughts and actions.' },
    { symbol: 'The Hawk', meaning: 'Associated with the Greek god Ares, connoting an unwavering stance toward achieving established goals.' },
  ],
  objectivesIntro:
    'To give flesh and meaning to its philosophy, vision, and mission, The University of Manila pledges to carry out the following institutional objectives:',
  objectives: [
    'It aims to concretize in the lives of its administrators, faculty, non-teaching personnel, and students a deep love for country so that they may be sensitive to the needs of their fellowmen and responsive to the issues of peace, social justice, freedom, human rights, and environmental concerns that affect everyone.',
    'It endeavors to provide a well-integrated quality education where love of science motivates students to undertake research on various disciplines and pursue continuing empowerment programs, especially in information technology, enabling them to help improve the quality of life of their people.',
    'It strives to produce graduates whose sense of commitment is fully anchored in love of virtue — an unwavering faith in the providential care of an Infinite God, strengthened with genuine moral fibers and equipped with human values and principles to brave the challenges of this troubled world.',
    'It seeks to form young men and women within the highest ethical standards of leadership and productivity; outstanding professionals who will transform their service areas into dynamic communities, both in their home country and in the global market, always anchored in the UM tradition of “Patria, Scientia et Virtus”.',
  ],
  coreValuesIntro:
    'The Core Values show how the academic community of the University of Manila — students, faculty members, deans, heads, support staff, and top-level administrators — act and work as a team inspired by the three UM Ideals: Patria, Scientia et Virtus.',
  coreValues: [
    {
      title: 'Commitment',
      detail: 'We are aware of our pledge to provide quality and accessible education to the Filipino youth and make our University a hallmark of virtuous and distinctive graduates.',
    },
    {
      title: 'Accountability',
      detail: 'We take full responsibility for our roles, decisions, and stewardship of institutional standards in delivering quality and accessible education to the Filipino youth.',
    },
    {
      title: 'Integrity',
      detail: 'We possess moral excellence and uprightness — fair, impartial, and honest in the performance of our tasks, conscious of individual productivity, and faithful to the delivery of quality services.',
    },
    {
      title: 'Political Will',
      detail: 'We love our country and are determined to contribute to nation-building through education that forms virtuous, outstanding citizens — stewards of our environment and empowered participants in improving family, community, society, and the world.',
    },
  ],
  qualityPolicyImage: aboutImg('quality-policy.png'),
  campusMapImage: aboutImg('campus-map.jpg'),
  featuredLeaders: [
    {
      name: 'Dr. Richard D. de Leon',
      role: 'Chairman, Board of Trustees · Dean, College of Computer Science & Engineering',
      photo: collegeImg('dean-richard-de-leon.jpg'),
    },
    {
      name: 'Dr. Dave Bernar L. de los Santos',
      role: 'President and Chief Academic Officer',
      photo: aboutImg('president-dave-bernar.jpg'),
    },
  ],
  administrationGroups: [
    {
      id: 'executive',
      label: 'Executive & Board of Trustees',
      members: [
        { name: 'Dr. Richard D. de Leon', role: 'Chairman, Board of Trustees; Dean, College of Computer Science & Engineering' },
        { name: 'Dr. Dave Bernar L. de los Santos', role: 'President and Chief Academic Officer' },
        { name: 'Atty. Joe-Santos B. Bisquera', role: 'Member, Board of Trustees; Vice-President for Legal Affairs' },
        { name: 'Atty. Diosdado G. Madrid', role: 'Corporate Secretary' },
        { name: 'Dr. Maria Elizabeth D. Borces', role: 'Member, Board of Trustees; Dean, College of Liberal Arts; Coordinator, Quality Assurance' },
        { name: 'Dr. Emiline D. Borces', role: 'Member, Board of Trustees; Dean, College of Hospitality Management' },
        { name: 'Prof. Hans Alexander A. de Leon', role: 'Comptroller; Dean, College of Business Administration and Accountancy' },
      ],
    },
    {
      id: 'deans',
      label: 'Academic Deans & Principal',
      members: [
        { name: 'Dr. Lourdes D. Sabile', role: 'Dean, College of Graduate Studies; Director, Research and Development Center' },
        { name: 'Dr. Esther de Leon', role: 'Dean, College of Education' },
        { name: 'Dr. Mario Angelo E. Paquidao', role: 'Dean, College of Criminology' },
        { name: 'Dr. Jay Razon', role: 'Dean, School of Foreign Service & College of Hospitality Management' },
        { name: 'Dr. Anthony A. Mondejar', role: 'Assistant Dean, College of Criminology; Director for Discipline' },
        { name: 'Ms. Nieva Gomez', role: 'Principal, Elementary and High School Department' },
      ],
    },
    {
      id: 'directors',
      label: 'Program Directors',
      members: [
        { name: 'Dr. Arsenia Lucy', role: 'Director, Student Affairs' },
        { name: 'Dr. Prose Arreola', role: 'Program Director, College of Business Administration and Accountancy' },
        { name: 'Prof. Paul B. Leviste', role: 'Program Director, College of Criminology' },
        { name: 'Prof. Benjamin S. Jaramilla', role: 'Program Director of HM; Director, Planning of Student Activities' },
        { name: 'Engr. Sean Lopez', role: 'Program Director, College of Engineering and Computer Science' },
        { name: 'Dr. Marjunell P. Mendoza', role: 'Program Director, College of Liberal Arts' },
      ],
    },
    {
      id: 'services',
      label: 'Administrative & Campus Services',
      members: [
        { name: 'Prof. Julious Caesar Ilican', role: 'Guidance Counselor' },
        { name: 'Dr. Lita Sagun', role: 'Guidance Counselor' },
        { name: 'Ms. Nieves G. Gomez', role: 'Registrar; Director, Human Resources Management Development' },
        { name: 'Ms. Rosalinda C. Villegas', role: 'Director of Internal Financial Audit' },
        { name: 'Ms. Maria Teresa A. Cawile', role: 'Director of Finance and Accounting' },
        { name: 'Ms. Mercedes Dizon', role: 'Chief Librarian' },
        { name: 'Mr. Renan Santos', role: 'Assistant Chief Librarian' },
        { name: 'Prof. Joselito R. Borces', role: 'Athletics Director' },
        { name: 'Prof. Marjorie D. Borces', role: 'Director, CESDEV Program' },
        { name: 'Prof. Gemma L. Sundiam', role: 'Director, General Services' },
        { name: 'Dr. Mabeth J. Arranz', role: 'University Physician' },
        { name: 'Dr. Lolita de Asas-Enteria', role: 'University Dentist' },
        { name: 'Ms. Mildred Maceda', role: 'University Nurse' },
        { name: 'Ms. Gloddeh Ann F. Pajinag', role: 'University Nurse' },
        { name: 'Dr. Michelle Ferraren', role: 'Psychometrician' },
        { name: 'Maj. Louie A. Nicolas', role: 'ROTC Commandant' },
        { name: 'Arch. Jocelyn dela Fuente', role: 'Director, Physical Plant and Facilities' },
        { name: 'Ms. Electa D. Arevalo', role: 'Chief Supervisor, Physical Plant & Facilities' },
        { name: 'Ms. Sheryl D. Sagaral', role: 'Property Custodian' },
      ],
    },
  ],
  contact: {
    address: '546 Mariano V. delos Santos Street, Sampaloc, Manila, Philippines 1008',
    phones: ['(02) 8735-5084', '+63 954 402 3617', '+63 961 358 2118'],
    email: 'umnla.edu.ph@gmail.com',
  },
}

export const researchData = {
  director: {
    name: 'Dr. Lourdes D. Sabile',
    role: 'Director for Research and Development Center',
    photo: collegeImg('principal-lourdes-sabile.jpg'),
  },
  about: [
    'The University of Manila Research and Development Center started its scholarly activities before World War II by publishing the Student Leader, which later became Campus Leader, and the Law Gazette (College of Law Journal). After World War II, in 1951, the Journal of East Asiatic Studies (Graduate School Journal) was published with Dr. Charles O. Houston, Jr. as editor and Alfonso B. Millena as associate editor. The UM Business Logbook (Business Administration and Accountancy) was also published at this time.',
    'In the initial issue of the Journal of East Asiatic Studies, the statement of Objectives and Purposes was clearly spelled out: “The University of Manila and the Editor believe that the functions of a university should be much broader in the East than even in the West, since so many more problems face the people of the East today, in depth, breadth and gravity, than have faced the peoples of the West for generations.”',
    'More than forty years later, developments across the Pacific Rim and the Asia-Pacific region point toward economic prosperity and regional collaboration. Continuing this journal’s mission, the Research and Development Center presents the results of specialized studies by scholars across disciplines on peoples, traditions, history, and ideas — extending and broadening knowledge about the world.',
    'The University continues to strengthen the context and quality of its publications and institutionalize research programs under one central organization, advancing its goal of globalization across all academic departments.',
  ],
  vision:
    'To be a leading institution in transformative and innovative research that embodies the school trilogy of ideals — Patria, Scientia, and Virtus — fostering love of country, pursuit of knowledge, and excellence in character for the betterment of society.',
  mission:
    'To promote and sustain quality research grounded in Patria (love of country), strengthened by Scientia (knowledge and wisdom), and guided by Virtus (virtue and integrity) through ethical inquiry, innovation, collaboration, and community engagement that respond to societal needs and contribute to national and global development.',
  goalsIntro:
    'In line with the policy, Vision, and Mission of the University of Manila regarding the significance of research in promoting affordable and quality education, the goals of the Research and Development Center are:',
  goals: [
    'Sustain a culture of research through the institutionalization of a continuing research capability program for the colleges.',
    'Contribute to development through relevant research.',
    'Develop and promote scholarships through actual research across disciplines.',
    'Make use of the best practices in the planning and development of a research project.',
    'Create linkages with HEIs with regard to refereed research journals, here and abroad.',
    'Conduct benchmarking with national and international professional associations on trends and initiatives in education and industry through research paper presentations.',
  ],
  publications: [
    {
      title: 'Criminology Journal — 2021–2022 Issue',
      type: 'Official PDF Publication',
      href: 'https://www.um.edu.ph/wp-content/uploads/2026/03/Criminology-Journal-2021-2022-Issue-1.pdf',
      summary: 'Peer-compiled research studies and scholarly papers published through the University of Manila Research and Development Center.',
    },
    {
      title: 'Journal of East Asiatic Studies (Est. 1951)',
      type: 'Historical Graduate School Journal',
      href: null,
      summary: 'Founded under editor Dr. Charles O. Houston, Jr. and associate editor Alfonso B. Millena, dedicated to multidisciplinary studies across Asia and the Pacific Rim.',
    },
    {
      title: 'Law Gazette & UM Business Logbook',
      type: 'College Publications',
      href: null,
      summary: 'Longstanding academic publications representing the College of Law and the College of Business Administration and Accountancy.',
    },
  ],
}

export const communityData = {
  director: {
    name: 'Prof. Marjorie D. Borces',
    role: 'Director, Community Extension Services and Development (CESDEV) Program',
    photo: instImg('dir-marjorie-borces.jpg'),
  },
  vision:
    'The Community Extension Services and Development (CESDEV) Program of The University of Manila is a dynamic, facilitative, and integrative program that assists community residents, especially those in depressed areas in the country, to become responsible, proactive, and self-reliant.',
  mission:
    'To effect an environment supportive of the development of socially aware and responsible, self-reliant Filipinos.',
  objectives: [
    'Promote the spirit of volunteerism among University administrators, staff, and students in extending help to the needy through service programs and projects.',
    'Mobilize different campus organizations and encourage their active participation in community service activities.',
    'Attain excellence in community service through values formation, relevant policy contribution, and outreach on literacy and occupational skills.',
  ],
  excellencePillars: [
    'Cultivating values and culture toward attaining an improved quality of life.',
    'Playing a major role in the making of important and relevant policies.',
    'Conducting outreach programs on literacy and occupational skills for various sectors in the service area.',
  ],
  benefits: [
    'Increases public understanding and support for an issue',
    'Ensures local decisions reflect the interest of the community',
    'Allows different perspectives to be represented',
    'Builds accountability and trust',
    'Identifies shared community concerns, interests, and goals',
    'Creates strong, healthy, vibrant places to live, work, learn, and plan',
    'Allows for creative problem-solving',
    'Increases social capital',
    'Develops new community leaders',
    'Helps in the discovery of community assets, skills, and resources',
  ],
  serviceLearningIntro:
    'For many students, service-learning is their first opportunity to work off-campus in a community different from their own. Applying the Three Phase Development Model, preparation serves as the exposure and capacity-building phase that enables students to take on greater independent responsibility.',
  preparationStrategies: [
    'Provide a thorough overview of the service-learning course component in the syllabus, outlining its rationale, grade weight, and semester structure.',
    'Set achievably high expectations and share Student Responsibilities at UM — strong community partnerships have led to recommendations, internships, and permanent roles.',
    'Invite the community partner to class to share their mission, vision, role in the community, project nature, and expectations for students.',
    'Arrange an orientation or tour of the community partner site so students become familiar with the environment and meet community members.',
    'Integrate cultural competency awareness training so students collaborate effectively across diverse communities, populations, and backgrounds.',
  ],
  reflectionBenefits: [
    'See connections between course learning objectives and civic engagement activities.',
    'Examine past beliefs and newfound ways of understanding the world.',
    'Synthesize and derive new meaning from structured field experiences.',
    'Think more deeply about social justice and broader implications of course topics.',
    'Reflect upon the student’s own learning process.',
  ],
  fourCs: [
    { letter: 'C', title: 'Continuous', detail: 'Reflection activities are encouraged throughout the semester in a variety of formats.' },
    { letter: 'C', title: 'Connected', detail: 'Reflections refer directly to each student’s specific service-learning project.' },
    { letter: 'C', title: 'Challenging', detail: 'Prompts push students to think critically about civic engagement and academic course content.' },
    { letter: 'C', title: 'Contextualized', detail: 'Activities remain consistent with and complementary to broader course content.' },
  ],
  outreachSpotlight: {
    title: 'Community Outreach Program — Villar Integrated School, Botolan, Zambales',
    description:
      'Led by Prof. Marjorie D. Borces, CESDEV Program Director, the University of Manila conducted a comprehensive community outreach program at Villar Integrated School in Botolan, Zambales. Activities included a feeding program, classroom teaching on functional literacy, and donations of school supplies and gifts.',
    photos: Array.from({ length: 15 }, (_, i) => ({
      src: instImg(`outreach-${i + 1}.jpg`),
      title: `Villar Integrated School Outreach — Photo ${i + 1}`,
      alt: `University of Manila CESDEV community outreach at Villar Integrated School, Botolan, Zambales (${i + 1} of 15)`,
    })),
  },
}

export const linkagesData = {
  intro: [
    'The University of Manila has established strong educational, cultural, and business linkages with local and international institutions to respond synergistically to the challenges of global education and the increasing impact of a knowledge society.',
    'The University maintains sisterhood agreements with Asian universities including Dohto University (Sapporo and Monbetsu, Hokkaido, Japan), Tokai University (Tokyo, Japan), Hansung University (Seoul, Korea), Cheng Kung Commercial and Technical High School (Taiwan), Meio University (Nago City, Okinawa, Japan), Cheongju University (South Korea), and Phuket Rajabhat University (Thailand).',
    'Under these agreements, international students and professors study and teach at UM while UM students and faculty participate in academic exchanges in Japan and Korea. Since 1913, the University has welcomed both Filipino learners and international students seeking quality education and research.',
  ],
  sisterSchools: [
    { name: 'Dohto University', location: 'Hokkaido, Japan' },
    { name: 'Tokai University', location: 'Tokyo, Japan' },
    { name: 'Meio University', location: 'Okinawa, Japan' },
    { name: 'Hansung University', location: 'Seoul, South Korea' },
    { name: 'Cheongju University', location: 'South Korea' },
    { name: 'Cheng Kung Commercial & Technical High School', location: 'Taiwan' },
    { name: 'Phuket Rajabhat University', location: 'Thailand' },
  ],
  internationalLogos: Array.from({ length: 11 }, (_, i) => ({
    name: `International Partner ${i + 1}`,
    src: linkImg(`linkages-${i + 1}.png`),
  })),
  industryPartners: [
    { name: 'Emiramona Garden Hotel', src: linkImg('emiramona-logo.jpg') },
    { name: 'Lotel d Emily', src: linkImg('lotel-d-emily.jpg') },
    { name: 'Department of Foreign Affairs (DFA)', src: linkImg('dfa-logo.png') },
    { name: 'National Parks Development Committee (NPDC)', src: linkImg('npdc-logo.png') },
    { name: 'Department of Justice (DOJ)', src: linkImg('doj-logo.png') },
    { name: 'Recto High School', src: linkImg('recto-high.jpg') },
    { name: 'DILG', src: linkImg('dilg-logo.png') },
    { name: 'Department of Agriculture', src: linkImg('da-logo.png') },
    { name: 'The Manila Hotel', src: linkImg('manila-hotel.jpg') },
    { name: 'DPWH', src: linkImg('dpwh-logo.png') },
    { name: 'Paradigma International Inc.', src: linkImg('paradigma-logo.jpg') },
    { name: 'Go Hotels', src: linkImg('go-hotels.png') },
    { name: 'Lipa City Colleges', src: linkImg('lipa-city-colleges.png') },
    { name: 'Philippine Red Cross', src: linkImg('red-cross.png') },
  ],
  memberships: [
    { name: 'ASAIHL', src: linkImg('asaihl-logo.jpg') },
    { name: 'COHREP', src: linkImg('cohrep-logo.png') },
    { name: 'PACU', src: linkImg('pacu-logo.png') },
    { name: 'ACSCU-ACI', src: linkImg('acscu-logo.png') },
    { name: 'PACUCOA', src: linkImg('pcu-logo.jpg') },
    { name: 'EdukCircle', src: linkImg('eduk-circle.jpg') },
    { name: 'PAFTE', src: linkImg('pafte-logo.jpg') },
  ],
  otherMemberships: [
    'International Association of Universities (IAU) — Paris, France',
    'University-Belt Consortium',
    'Philippine Society for Educational Research and Evaluation (PSERE)',
    'Philippine Association of Graduate Education (PAGE)',
  ],
  facultyHighlight: {
    title: 'Faculty with Real-World Expertise',
    body: 'At the University of Manila, students are guided by accomplished educators and industry practitioners who inspire excellence, innovation, and lifelong learning through both academic knowledge and professional experience.',
  },
  ojt: {
    title: 'On-the-Job Training Program',
    tagline: 'Learn Today. Lead Tomorrow.',
    image: linkImg('ojt-experience.jpg'),
    seemesolLogo: linkImg('seemesol.png'),
    paragraphs: [
      'The University of Manila’s career-focused curriculum combines quality education, hands-on learning, and industry relevance to prepare students for successful careers and lifelong professional growth.',
      'Through our partnership with SEEMESOL, a leading digital career and recruitment platform, UM students and graduates gain direct access to job opportunities, employer networks, internships, and career development resources.',
      'The University of Manila has entered into a Memorandum of Agreement (MOA) with SEEMESOL to strengthen graduate employability and connect students with industry partners — providing a clear pathway from education to meaningful employment.',
    ],
  },
  alumniStories: [
    { src: linkImg('alumni-1.jpg'), title: 'Alumni Success Story 1' },
    { src: linkImg('alumni-2.jpg'), title: 'Alumni Success Story 2' },
    { src: linkImg('alumni-3.jpg'), title: 'Alumni Success Story 3' },
  ],
}
