// Official college and school profiles sourced from www.um.edu.ph.
// Images are stored locally in public/photos/colleges/ (and shared campus photos in public/photos/).

const img = (file) => `${import.meta.env.BASE_URL}photos/colleges/${file}`
const photo = (name) => `${import.meta.env.BASE_URL}photos/${name}.webp`

const FOUR_YEARS = ['First Year', 'Second Year', 'Third Year', 'Fourth Year']

const PACUCOA = {
  title: 'PACUCOA – Accredited Level IV',
  body: 'Philippine Association of Colleges and Universities – Commission on Accreditation',
  badge: img('badge-pacucoa.png'),
}

const ACSCU = {
  title: 'ACSCU-ACI – Level IV Re-Accredited',
  body: 'Association of Christian Schools, Colleges, and Universities – Accrediting Council, Inc.',
  badge: img('badge-acscu.png'),
}

export const colleges = [
  {
    slug: 'college-of-education',
    name: 'College of Education',
    shortName: 'College of Education',
    level: 'Undergraduate',
    founded: 'July 1, 1923',
    officeIndex: 10,
    banner: img('banner-education.jpg'),
    logo: img('logo-education.jpg'),
    recognition: PACUCOA,
    leaders: [
      {
        name: 'Esther de Leon',
        role: 'Dean, College of Education',
        photo: img('dean-esther-de-leon.jpg'),
      },
    ],
    summary: 'Prepares competent, outcomes-based elementary and secondary educators rooted in Patria, Scientia et Virtus.',
    units: [
      {
        id: 'education',
        title: 'College of Education',
        about: [
          'The College of Education of The University of Manila was opened on July 1, 1923. It is dedicated particularly to the preparation of teachers to man the ever-growing network of schools and colleges all over the country; and to provide opportunities for professional growth and development for those who are already in the teaching field.',
          'With the breakthrough developments in the education sector of the country and the increasing impact of knowledge society, the College is continuously studying and experimenting on new procedures leading to better teaching, learning, and living. Further, the College has fully implemented the Outcomes-Based Education (OBE) which is a student-centered fashion of delivering education to the students, making them life-long learners. Likewise, the College has recognized in its programs the 21st century skills expected of its graduates, thus, the latest technology is used extensively to better implement the teaching and learning procedures.',
          'Faculty members are sent abroad to specialize in their chosen lines, and the faculty line-up is continuously strengthened by the addition of trained instructors versed in the newer techniques. University and community researches are being undertaken with the end view of integrating the activities of the university, its community, and the global arena.',
          'In recognition of the quality standards and practices of the College of Education, the Philippine Association of Colleges and Universities-Commission on Accreditation or PACUCOA, a member of the Federation of Accrediting Agencies in the Philippines or FAAP, granted Level II Re-accreditation status for its programs Bachelor of Elementary Education and Bachelor of Science in Secondary Education.',
        ],
        generalObjectives:
          'The University of Manila, College of Education, a teacher-training program, is committed to produce educator-mentors who are experts in their various fields of specialization directed towards excellence, competence, quality, productivity and relevance, whose personal lives are vivid reflections of the UM philosophy of Education within which they have been formed: “Patria, Scientia et Virtus” (Love of Country, Love of Science and Love of Virtue).',
        specificObjectivesGroups: [
          {
            heading: 'A. Bachelor in Secondary Education',
            items: [
              'To produce Secondary teachers who by the testimony of their lives shall be living epitomes of the UM trilogy of ideals; “Patria” (love of country), “Scientia” (love of science) et “Virtus” (love of virtue); mentors who shall effectively play the role of the crisis intervenors and leaders in the many adolescent lives they will form;',
              'To instill in the persons of the would-be secondary educators a deep and clear understanding of the stages of human development; a thorough appreciation of the concepts of individual differences and the rich potentials of creative teaching and learning experiences of journeying with today’s adolescent learners.',
              'To produce Secondary teachers who are experts in their own chosen fields of specialization and in research, fully equipped with the latest teaching strategies and techniques; educators who are well-guided by the highest tenets of professionalism and ethical standards as they work towards empowering the youth.',
            ],
          },
          {
            heading: 'B. Bachelor in Elementary Education',
            items: [
              'To produce Elementary teachers who are imbued with the trilogy of UM ideals of love of country; love of science and love of virtue (Patria, Scientia, et Virtus); mentors who are ready to give the best of themselves to the mission and the apostolate of empowering the youth of the nation.',
              'To provide teachers who are fully equipped with the latest trends in teaching strategies, competencies, skills and research; educators who are deeply steeped in the highest tenets of professionalism and ethical standards who shall lay the solid foundation of education of the pupils who will come under their care.',
              'To inculcate in the would-be teachers the exemplification of moral virtues such as integrity, honesty, discipline, spirituality and social responsibility in imitation of Christ, the greatest teacher as they shall go about performing their roles as leader mentors of the young.',
            ],
          },
        ],
        piloIntro: 'Upon successful completion of a teacher education program, graduates of the College of Education shall be able to:',
        pilo: [
          'Demonstrate a comprehensive understanding of educational foundations by applying philosophical, historical, sociological, psychological, legal, and multicultural perspectives in teaching and learning.',
          'Demonstrate mastery of subject matter and pedagogy by designing, implementing, and evaluating learner-centered, inclusive, and outcomes-based instructional strategies appropriate to diverse learners.',
          'Develop and implement curriculum and instructional materials that are responsive to learners’ needs, aligned with national curriculum standards, and supportive of 21st-century learning competencies.',
          'Utilize assessment and evaluation strategies to measure, monitor, interpret, and improve student learning while providing timely and constructive feedback.',
          'Integrate information and communication technologies (ICT), digital learning tools, and emerging educational technologies to enhance teaching effectiveness, student engagement, and lifelong learning.',
          'Conduct educational research and classroom-based action research to address instructional challenges, improve educational practices, and contribute to the advancement of knowledge in education.',
          'Communicate effectively in English and Filipino through oral, written, and digital communication while demonstrating professionalism in academic and educational settings.',
          'Demonstrate leadership, collaboration, and interpersonal skills by working effectively with learners, parents, colleagues, administrators, and community stakeholders to promote quality education.',
          'Practice ethical, inclusive, and socially responsive teaching by upholding the values of integrity, respect, equity, diversity, environmental stewardship, and professional responsibility in accordance with the teaching profession’s ethical standards.',
          'Promote innovation, critical thinking, creativity, and problem-solving by creating meaningful learning experiences that prepare learners for lifelong learning and active citizenship.',
          'Engage in continuous professional development by pursuing lifelong learning, reflective practice, professional collaboration, and evidence-based teaching to improve instructional competence.',
          'Demonstrate commitment to nation-building and global citizenship by embodying the University of Manila’s ideals of Patria, Scientia et Virtus through quality teaching, community engagement, educational leadership, and service to society.',
        ],
        peo: [
          {
            title: 'Professional Excellence',
            description: 'Demonstrate competence and excellence in teaching by effectively applying content knowledge, pedagogical skills, assessment strategies, and educational technologies to facilitate meaningful learning in secondary education.',
          },
          {
            title: 'Ethical and Values-Oriented Practice',
            description: 'Practice the teaching profession with integrity, professionalism, compassion, and accountability while upholding the ethical standards of educators and exemplifying the University of Manila’s ideals of Patria, Scientia et Virtus.',
          },
          {
            title: 'Leadership and Community Engagement',
            description: 'Provide educational leadership by collaborating with schools, families, and communities in developing inclusive, learner-centered, and socially responsive educational programs that contribute to nation-building.',
          },
          {
            title: 'Research and Innovation',
            description: 'Engage in educational research, innovation, and reflective practice to improve teaching effectiveness, address educational challenges, and contribute to the advancement of the teaching profession.',
          },
          {
            title: 'Lifelong Learning and Global Competence',
            description: 'Pursue continuous professional development, lifelong learning, and global engagement by adapting to emerging educational trends, technological advancements, and diverse learning environments while maintaining competence as professional educators.',
          },
        ],
        attributes: [],
        careers: [
          'Elementary Teacher',
          'Secondary / High School Teacher',
          'College Instructor',
          'Special Education (SPED) Teacher',
          'Preschool or Early Childhood Teacher',
          'Guidance Associate or Counselor Assistant',
          'School Administrator',
          'Curriculum Developer',
          'Educational Researcher',
          'Trainer or Facilitator',
          'Academic Coordinator',
          'Online Tutor or ESL Teacher',
          'Library or Learning Resource Staff',
          'Instructional Materials Writer',
          'Education Program Specialist',
          'Corporate Trainer',
          'Community Educator',
          'Review Center Instructor',
        ],
        degrees: [
          { name: 'Bachelor of Elementary Education', years: FOUR_YEARS },
          {
            name: 'Bachelor of Secondary Education',
            majors: [
              'English',
              'Filipino',
              'Mathematics',
              'Physical Science',
              'Guidance and Counseling',
              'Computer Education',
              'Social Studies',
            ],
            years: FOUR_YEARS,
          },
        ],
      },
    ],
  },

  {
    slug: 'college-of-engineering',
    name: 'College of Engineering',
    shortName: 'College of Engineering',
    level: 'Undergraduate',
    founded: 'December 1945',
    officeIndex: 5,
    banner: img('banner-engineering.jpg'),
    logo: img('logo-engineering.jpg'),
    recognition: ACSCU,
    leaders: [
      {
        name: 'Richard D. de Leon',
        role: 'Dean, College of Computer Science & Engineering',
        photo: img('dean-richard-de-leon.jpg'),
      },
      {
        name: 'Engr. Sean Lopez',
        role: 'Program Director, College of Engineering and Computer Science',
        photo: img('dir-sean-lopez.jpg'),
      },
    ],
    summary: 'Trains Civil and Industrial Engineers built for sustainable infrastructure, systems optimization, and nation-building.',
    units: [
      {
        id: 'civil-engineering',
        title: 'Civil Engineering',
        about: [
          'Barely four months when the harrowing and nerve jittering World War II ended on August 15, 1945, The University of Manila formally opened the College of Engineering in December of the same year. Although fighting was still going on in some parts of Northern Luzon, Gen. McArthur announced on July 4, 1945 that “the entire Philippine Island is now liberated and the Philippine campaign can be regarded as virtually closed.” Those were the crucial years when the country was in the crossroads of indecision. All around was silence. The whole nation mourned. The Filipinos’ valiant spirit was the only engine which fueled their collective engines towards rehabilitation and rebuilding. The University of Manila, having this in mind placed itself in the forefront of nation building by training skilled citizens in the field of Engineering. The role of the technically trained men in a developing country like the Philippines is a major one, and in this stage of the nation’s industrialization efforts there is a great demand for them.',
          'The College of Engineering offers degrees in Bachelor of Science in Industrial Engineering and Bachelor of Science in Civil Engineering.',
        ],
        generalObjectives:
          'The University of Manila College of Engineering is committed to the continuing empowerment of future Civil and Industrial professional engineers, who by their scientific, mathematical, technological and engineering expertise shall be in the forefront of nation building as they shall contribute their share to development both in the local and international scenes fully anchored in the UM trilogy of Ideals: “Love of Country (Patria)”, “Love of Science (Scientia)”, “Love of Virtue (Virtus)”.',
        specificObjectivesGroups: [
          {
            heading: null,
            items: [
              'To train prospective engineers who will not only be morally upright, but also honest and sincere and equally competent and efficient in their delivery of service to their constituents and clients.',
              'To develop civil and industrial engineers who are research-oriented and environmentally concerned, who will exercise leadership in the public and private sectors, as they will man various organizations involved in infrastructure projects and nation-building.',
              'To equip prospective engineers with the competencies, skills and values, as well as the latest trends and developments in the field of engineering and other applied sciences.',
              'To produce would-be Civil and Industrial Engineers who are capable of designing and constructing quality infrastructure projects and who are capable of conducting topographic surveys and other related works.',
            ],
          },
        ],
        piloIntro: 'Upon successful completion of the Bachelor of Science in Civil Engineering program, graduates shall be able to:',
        pilo: [
          'Apply knowledge of mathematics, natural sciences, engineering sciences, and civil engineering principles to identify, formulate, analyze, and solve complex civil engineering problems.',
          'Design safe, sustainable, resilient, and cost-effective civil engineering systems and infrastructure such as buildings, bridges, highways, transportation systems, water resources, geotechnical works, and construction projects that meet technical, environmental, economic, legal, and societal requirements.',
          'Conduct engineering investigations and research by designing experiments, collecting and analyzing data, interpreting results, and utilizing evidence-based approaches to improve civil engineering practices.',
          'Utilize modern engineering tools, digital technologies, modeling and simulation software, Building Information Modeling (BIM), Geographic Information Systems (GIS), and other engineering applications appropriate to professional civil engineering practice.',
          'Apply engineering design, project planning, and construction management principles in the implementation, monitoring, evaluation, and maintenance of civil engineering projects while ensuring quality, safety, and regulatory compliance.',
          'Communicate effectively through engineering reports, technical drawings, design specifications, project proposals, presentations, and professional correspondence with clients, stakeholders, and multidisciplinary teams.',
          'Function effectively as a leader or member of multidisciplinary and multicultural teams by demonstrating professionalism, collaboration, leadership, project management, and interpersonal competence.',
          'Practice ethical, legal, and professional responsibility by adhering to engineering standards, the Civil Engineering Code of Ethics, occupational safety and health regulations, environmental laws, and principles of sustainable development.',
          'Evaluate the environmental, economic, social, cultural, and global impacts of civil engineering solutions and integrate disaster risk reduction, climate resilience, sustainability, and resource conservation into engineering practice.',
          'Apply engineering management and entrepreneurial principles in project planning, procurement, cost estimation, contract administration, quality assurance, risk management, and organizational leadership.',
          'Engage in lifelong learning, innovation, and continuous professional development by adapting to emerging technologies, advanced construction methods, smart infrastructure, research, and evolving professional standards.',
          'Exemplify patriotism, integrity, excellence, and public service by embodying the University of Manila’s ideals of Patria, Scientia et Virtus and contributing engineering knowledge and skills toward nation-building, infrastructure development, environmental stewardship, and the welfare of society.',
        ],
        peo: [
          {
            title: 'Professional Engineering Practice',
            description: 'Demonstrate competence in the planning, analysis, design, construction, operation, and maintenance of civil engineering projects by applying sound engineering principles, technical expertise, and modern technologies in accordance with national and international standards.',
          },
          {
            title: 'Ethical Leadership and Professional Responsibility',
            description: 'Practice the civil engineering profession with integrity, accountability, environmental stewardship, and social responsibility while upholding professional ethics, public safety, and the University of Manila’s ideals of Patria, Scientia et Virtus.',
          },
          {
            title: 'Innovation, Research, and Sustainable Development',
            description: 'Apply research, innovation, and evidence-based engineering solutions to address complex infrastructure challenges, promote sustainable development, enhance disaster resilience, and contribute to national and community development.',
          },
          {
            title: 'Leadership, Collaboration, and Project Management',
            description: 'Demonstrate effective leadership and collaboration in multidisciplinary teams by applying engineering management, communication, project planning, quality assurance, and entrepreneurial principles in the successful implementation of civil engineering projects.',
          },
          {
            title: 'Lifelong Learning and Global Competence',
            description: 'Pursue continuous professional development, advanced studies, professional licensure, and lifelong learning while adapting to emerging technologies, global engineering practices, and evolving industry standards to remain competitive in the civil engineering profession.',
          },
        ],
        attributes: [
          {
            heading: 'Graduate Attributes — BUILDERS',
            acronym: 'BUILDERS',
            letters: [
              { letter: 'B', title: 'Builder of Sustainable Communities' },
              { letter: 'U', title: 'Understanding of Engineering Principles' },
              { letter: 'I', title: 'Innovative Problem Solver' },
              { letter: 'L', title: 'Leadership-Oriented Professional' },
              { letter: 'D', title: 'Dedicated to Quality and Safety' },
              { letter: 'E', title: 'Ethical Practitioner' },
              { letter: 'R', title: 'Resilient and Resourceful' },
              { letter: 'S', title: 'Service-Driven Engineer' },
            ],
            statement: 'BSCE graduates are BUILDERS who apply engineering knowledge, innovation, leadership, ethical responsibility, and resilience to develop sustainable infrastructure and improve the quality of life in society.',
          },
        ],
        careers: [
          'Structural Engineer',
          'Construction Engineer',
          'Project Engineer',
          'Site Engineer',
          'Transportation Engineer',
          'Geotechnical Engineer',
          'Environmental Engineer',
          'Water Resources Engineer',
          'Quantity Surveyor',
          'Construction Manager',
          'Urban and Regional Planner',
          'Quality Control Engineer',
          'Safety Engineer',
          'CAD Designer / Drafter',
          'Consulting Engineer',
          'Government Engineer',
          'Research and Development Engineer',
          'Civil Engineering Instructor or Professor',
        ],
        degrees: [
          { name: 'Bachelor of Science in Civil Engineering', years: FOUR_YEARS },
        ],
      },
      {
        id: 'industrial-engineering',
        title: 'Industrial Engineering',
        about: [
          'Barely four months when the harrowing and nerve jittering World War II ended on August 15, 1945, The University of Manila formally opened the College of Engineering in December of the same year. Although fighting was still going on in some parts of Northern Luzon, Gen. McArthur announced on July 4, 1945 that “the entire Philippine Island is now liberated and the Philippine campaign can be regarded as virtually closed.” Those were the crucial years when the country was in the crossroads of indecision. All around was silence. The whole nation mourned. The Filipinos’ valiant spirit was the only engine which fueled their collective engines towards rehabilitation and rebuilding. The University of Manila, having this in mind placed itself in the forefront of nation building by training skilled citizens in the field of Engineering. The role of the technically trained men in a developing country like the Philippines is a major one, and in this stage of the nation’s industrialization efforts there is a great demand for them.',
          'The College of Engineering offers degrees in Bachelor of Science in Industrial Engineering and Bachelor of Science in Civil Engineering.',
        ],
        generalObjectives:
          'The University of Manila College of Engineering is committed to the continuing empowerment of future Civil and Industrial professional engineers, who by their scientific, mathematical, technological and engineering expertise shall be in the forefront of nation building as they shall contribute their share to development both in the local and international scenes fully anchored in the UM trilogy of Ideals: “Love of Country (Patria)”, “Love of Science (Scientia)”, “Love of Virtue (Virtus)”.',
        specificObjectivesGroups: [
          {
            heading: null,
            items: [
              'To train prospective engineers who will not only be morally upright, but also honest and sincere and equally competent and efficient in their delivery of service to their constituents and clients.',
              'To develop civil and industrial engineers who are research-oriented and environmentally concerned, who will exercise leadership in the public and private sectors, as they will man various organizations involved in infrastructure projects and nation-building.',
              'To equip prospective engineers with the competencies, skills and values, as well as the latest trends and developments in the field of engineering and other applied sciences.',
              'To produce would-be Civil and Industrial Engineers who are capable of designing and constructing quality infrastructure projects and who are capable of conducting topographic surveys and other related works.',
            ],
          },
        ],
        piloIntro: 'Upon successful completion of the Bachelor of Science in Industrial Engineering program, graduates shall be able to:',
        pilo: [
          'Apply mathematics, natural sciences, engineering sciences, and industrial engineering principles to identify, analyze, and solve complex engineering and organizational problems.',
          'Design, improve, and optimize integrated systems involving people, materials, machines, information, energy, and financial resources to achieve productivity, quality, efficiency, safety, and sustainability.',
          'Design and conduct experiments, collect and analyze data, and interpret results using scientific, statistical, and engineering methods to support evidence-based decision-making and continuous improvement.',
          'Develop innovative engineering solutions by applying systems thinking, operations research, simulation, ergonomics, manufacturing systems, supply chain management, and quality engineering principles.',
          'Utilize modern engineering tools, digital technologies, business analytics, automation, and information systems to improve operational performance and organizational competitiveness while recognizing their capabilities and limitations.',
          'Apply engineering management principles in project management, production planning and control, logistics, facilities planning, risk management, engineering economics, and strategic decision-making.',
          'Communicate effectively through technical reports, engineering documentation, presentations, data visualization, and professional correspondence with multidisciplinary teams, clients, and stakeholders.',
          'Function effectively as a leader or member of multidisciplinary and multicultural teams by demonstrating professionalism, collaboration, innovation, leadership, and sound project management practices.',
          'Demonstrate ethical, legal, and professional responsibility by adhering to engineering standards, occupational safety and health regulations, quality management systems, environmental sustainability principles, and the engineering code of ethics.',
          'Evaluate the economic, environmental, societal, and global impacts of industrial engineering solutions and promote sustainable development, responsible resource utilization, and organizational resilience.',
          'Engage in lifelong learning, research, innovation, and continuous professional development by adapting to emerging technologies, Industry 4.0 practices, artificial intelligence, smart manufacturing, and evolving industrial standards.',
          'Exemplify patriotism, excellence, integrity, and service by embodying the University of Manila’s ideals of Patria, Scientia et Virtus and applying industrial engineering knowledge to improve organizational performance, national productivity, and the quality of life of communities.',
        ],
        peo: [
          {
            title: 'Professional Engineering Competence',
            description: 'Demonstrate competence in the design, improvement, and management of integrated systems involving people, materials, information, equipment, energy, and financial resources by applying industrial engineering principles to enhance productivity, quality, efficiency, and organizational performance.',
          },
          {
            title: 'Ethical Leadership and Professional Responsibility',
            description: 'Practice the industrial engineering profession with integrity, accountability, professionalism, and respect for ethical, legal, environmental, occupational safety, and quality standards while exemplifying the University of Manila’s ideals of Patria, Scientia et Virtus.',
          },
          {
            title: 'Innovation, Research, and Sustainable Development',
            description: 'Apply research, innovation, systems thinking, and data-driven decision-making to develop sustainable engineering solutions that address operational challenges, improve organizational competitiveness, and contribute to national development.',
          },
          {
            title: 'Leadership, Collaboration, and Engineering Management',
            description: 'Demonstrate leadership and effective collaboration in multidisciplinary teams by applying engineering management, operations research, project management, quality engineering, supply chain management, and continuous improvement principles in diverse organizational settings.',
          },
          {
            title: 'Lifelong Learning and Global Competence',
            description: 'Pursue continuous professional development, lifelong learning, professional licensure, advanced studies, and industry certifications while adapting to emerging technologies, Industry 4.0, digital transformation, artificial intelligence, and global engineering practices.',
          },
        ],
        attributes: [
          {
            heading: 'Graduate Attributes — OPTIMAL',
            acronym: 'OPTIMAL',
            letters: [
              { letter: 'O', title: 'Outcome-Oriented' },
              { letter: 'P', title: 'Problem Solver' },
              { letter: 'T', title: 'Technology-Driven' },
              { letter: 'I', title: 'Innovative' },
              { letter: 'M', title: 'Methodical' },
              { letter: 'A', title: 'Adaptive' },
              { letter: 'L', title: 'Lifelong Learner' },
            ],
            statement: 'BSIE graduates are OPTIMAL professionals who continuously improve systems, innovate processes, and adapt to changing organizational demands.',
          },
        ],
        careers: [
          'Industrial Engineer',
          'Production Supervisor',
          'Operations Manager',
          'Quality Assurance Engineer',
          'Supply Chain Analyst',
          'Logistics Coordinator',
          'Process Improvement Specialist',
          'Manufacturing Engineer',
          'Project Manager',
          'Inventory Control Specialist',
          'Safety Engineer',
          'Systems Analyst',
          'Cost Analyst',
          'Facilities Planner',
          'Procurement Officer',
          'Data Analyst',
          'Business Process Consultant',
          'Industrial Engineering Instructor or Professor',
        ],
        degrees: [
          { name: 'Bachelor of Science in Industrial Engineering', years: FOUR_YEARS },
        ],
      },
    ],
  },

  {
    slug: 'hospitality-foreign-service',
    name: 'College of Hospitality Management & School of Foreign Service',
    shortName: 'Hospitality & Foreign Service',
    level: 'Undergraduate',
    founded: '1992 / May 3, 1946',
    officeIndex: 12,
    banner: img('banner-hm-sfs.jpg'),
    logo: img('logo-hm.jpg'),
    recognition: ACSCU,
    leaders: [
      {
        name: 'Emiline D. Borces',
        role: 'Dean, School of Foreign Service & College of Hospitality Management',
        photo: img('dean-emiline-borces.jpg'),
      },
      {
        name: 'Prof. Benjamin S. Jaramilla',
        role: 'Program Director, School of Foreign Service & College of Hospitality Management',
        photo: null,
      },
    ],
    summary: 'Cultivates global hospitality managers and future diplomats trained with international OJT and diplomatic protocol.',
    units: [
      {
        id: 'hospitality-management',
        title: 'College of Hospitality Management',
        about: [
          'Under the vigilant stewardship of Dr. Virgilio de los Santos, the University has been placed to a higher level of credit and standard. In line with the thrusts of the government and to keep abreast with the demands of the modern times, in the year 1992, the University offered a one-year course in Hotel and Restaurant Management (HRM). Two years after, the course turned into a four-year degree program to answer the sought need for a comprehensive and practical education in the field of Hotel and Restaurant Management.',
          'To date, the College is one of the most populous academic units in the University. HRM students go to different countries like Singapore and Japan for their on-the-job training (OJT); this is apart from the domestic partner hotels and restaurants of the University as OJT venues.',
          'In recognition of the quality standards and practices of the College, the Association of Christian Schools, Colleges, and Universities or ACSCU-AAI, a member of the Federation of Accrediting Agencies in the Philippines or FAAP, granted Level I Formal Accreditation status for its program Bachelor of Science in Hotel and Restaurant Management.',
        ],
        generalObjectives:
          'The University of Manila, College of Hospitality Management aims to be the center of excellence in Hospitality Management Education in the Philippines by producing hotel and restaurant managers, entrepreneurs, and leaders equipped with the values, competencies, and skills fully anchored in the UM trilogy of Ideals: Patria, Scientia, et Virtus.',
        specificObjectivesGroups: [
          {
            heading: null,
            items: [
              'To provide students with strong theoretical and empirical training founded on the University ideals of patria, scientia, et virtus for management and entrepreneurial roles in the hospitality industry;',
              'To develop graduates who possess traits and competencies expected of future managers, entrepreneurs, and leaders in the industry, so as to assist in the development, growth, and professionalism of the hospitality industry;',
              'To immerse HM faculty members on current hospitality trends through active research, seminars, colloquia, workshops, training and membership with local and international professional organizations;',
              'To meet the changing demands of the hospitality industry by promoting quality classroom instruction and related learning experiences;',
              'To involve HM faculty members and students in the community program and services, such as livelihood and entrepreneurial activities.',
            ],
          },
        ],
        piloIntro: 'Upon successful completion of the Bachelor of Science in Hospitality Management program, graduates shall be able to:',
        pilo: [
          'Demonstrate comprehensive knowledge of hospitality management by applying theories, principles, and best practices in accommodation operations, food and beverage service, culinary management, events management, and other hospitality-related sectors.',
          'Deliver exceptional guest experiences by applying quality service standards, customer relationship management, cultural sensitivity, and professionalism in diverse hospitality settings.',
          'Apply managerial and leadership competencies in planning, organizing, directing, and controlling hospitality operations to achieve organizational effectiveness and sustainable business performance.',
          'Develop innovative and entrepreneurial hospitality ventures by preparing strategic business plans, identifying market opportunities, and implementing creative solutions that respond to industry trends and customer needs.',
          'Utilize information and communication technology (ICT), hospitality information systems, and digital platforms to improve operational efficiency, reservations management, revenue generation, marketing, and guest services.',
          'Apply research methods and data analytics to identify operational challenges, evaluate hospitality practices, and recommend evidence-based solutions that enhance organizational performance.',
          'Communicate effectively through oral, written, and digital communication while demonstrating professionalism in dealing with guests, colleagues, industry partners, and multicultural clientele.',
          'Demonstrate teamwork, leadership, and interpersonal competence by collaborating effectively with multidisciplinary teams and managing workplace relationships in local and international hospitality environments.',
          'Practice ethical, sustainable, and socially responsible hospitality management by promoting environmental stewardship, cultural preservation, occupational safety, food safety, and responsible tourism in accordance with national and international standards.',
          'Apply global hospitality standards by integrating international best practices, quality assurance systems, risk management, and regulatory requirements in hospitality operations.',
          'Engage in lifelong learning and continuous professional development by adapting to technological innovations, emerging hospitality trends, global industry practices, and changing customer expectations.',
          'Exemplify patriotism, integrity, and service excellence by embodying the University of Manila’s ideals of Patria, Scientia et Virtus and contributing to the growth of the Philippine hospitality industry through competent, ethical, and customer-centered professional practice.',
        ],
        peo: [
          {
            title: 'Professional Excellence',
            description: 'Demonstrate competence and leadership in hospitality management by effectively managing accommodation, food and beverage, culinary, events, and other hospitality operations while delivering exceptional guest experiences that meet local and international industry standards.',
          },
          {
            title: 'Ethical Leadership and Service Excellence',
            description: 'Practice the hospitality profession with integrity, professionalism, cultural sensitivity, and a strong commitment to customer service, sustainability, and social responsibility, exemplifying the University of Manila’s ideals of Patria, Scientia et Virtus.',
          },
          {
            title: 'Innovation, Entrepreneurship, and Industry Engagement',
            description: 'Develop and manage innovative hospitality enterprises and contribute to the growth of the hospitality and tourism industry through entrepreneurship, strategic management, technology adoption, and collaboration with industry partners and community stakeholders.',
          },
          {
            title: 'Research, Quality Improvement, and Sustainability',
            description: 'Utilize research, data-driven decision-making, and continuous quality improvement to enhance hospitality operations, promote sustainable practices, improve organizational performance, and address emerging challenges in the global hospitality industry.',
          },
          {
            title: 'Lifelong Learning and Global Competence',
            description: 'Pursue continuous professional development, lifelong learning, international certifications, and career advancement while adapting to technological innovations, global hospitality trends, multicultural environments, and evolving industry standards.',
          },
        ],
        attributes: [
          {
            heading: 'Outstanding Attributes — DIPLOMATS',
            acronym: 'DIPLOMATS',
            intro: 'Graduates of the College of Hospitality Management at the University of Manila are distinguished as future leaders and professionals who embody diplomacy, excellence, and a global mindset. They are trained to uphold the highest standards of the international hospitality industry — capable of navigating diverse cultures, leading with integrity, and delivering world-class service.',
            letters: [
              { letter: 'D', title: 'Dynamic', detail: 'Adaptable and forward-thinking, capable of thriving in fast-paced, evolving hospitality environments.' },
              { letter: 'I', title: 'Innovative', detail: 'Applies creativity and modern solutions to enhance guest experiences and operational efficiency.' },
              { letter: 'P', title: 'Professional', detail: 'Demonstrates high standards of conduct, appearance, and performance across all settings.' },
              { letter: 'L', title: 'Linguistically Competent', detail: 'Communicates effectively in multiple languages, recognizing the value of communication in global service.' },
              { letter: 'O', title: 'Organized', detail: 'Manages time, resources, and operations with precision and strategic planning.' },
              { letter: 'M', title: 'Multicultural', detail: 'Culturally fluent and respectful, embracing diversity in teams, clients, and global contexts.' },
              { letter: 'A', title: 'Analytical', detail: 'Uses critical thinking and data-driven decision-making to solve problems and improve service.' },
              { letter: 'T', title: 'Technologically Skilled', detail: 'Proficient in modern hospitality tools, systems, and platforms for efficient and seamless operations.' },
              { letter: 'S', title: 'Service-Oriented', detail: 'Deeply committed to genuine hospitality and creating exceptional guest experiences.' },
            ],
            statement: 'As DIPLOMATS, Hospitality Management graduates represent the University’s commitment to shaping competent, ethical, and innovative professionals in a fast-evolving global landscape.',
          },
        ],
        careers: [
          'Hotel Manager',
          'Restaurant Manager',
          'Front Office Associate / Manager',
          'Food and Beverage Supervisor',
          'Event Planner / Coordinator',
          'Tourism Officer',
          'Travel Consultant / Agent',
          'Cruise Ship Staff',
          'Housekeeping Supervisor',
          'Resort Manager',
          'Airline Cabin Crew',
          'Banquet or Catering Manager',
          'Guest Relations Officer',
          'Entrepreneur / Business Owner',
          'Bar and Beverage Supervisor',
          'Tour Coordinator',
          'Recreation and Leisure Officer',
          'Hospitality Instructor or Trainer',
        ],
        degrees: [
          { name: 'Bachelor of Science in Hospitality Management', years: FOUR_YEARS },
        ],
      },
      {
        id: 'foreign-service',
        title: 'School of Foreign Service',
        about: [
          'The School of Foreign Service opened on May 3, 1946. It is primarily concerned with the proper training of future officers and personnel of the diplomatic and consular offices of the Republic of the Philippines; the intelligent study of international problems; and the training of experts in foreign relations who are needed by commercial establishments, the different organs and instrumentalities of the United Nations, newspapers, radio firms, banking institutions, and universities.',
          'This School believes in the use of diplomacy as an instrument of peace and human progress, and seeks to instill this belief into the minds of its students. Besides the technical aspects of the course, the cultural side of the Foreign Service as a life career or profession is stressed.',
          'Classroom instruction is supplemented by a requirement for students to attend supervised tea and cocktail parties, dinners, receptions, cultural presentations, and guided tours as a practical training for personality development and for the proper observance of protocol and etiquette at diplomatic functions.',
        ],
        generalObjectives:
          'The School of Foreign Service of the University of Manila believes in the use of diplomacy as an instrument of peace and human progress. As such, the program seeks to instill this belief in the potency of Foreign Service empowerment as an instrument of goodwill in the young men and women who would like to pursue a career in diplomatic relations and foreign service who by their level of commitment and quality of service exemplify “Love of Country” (Patria), “Love of Science” (Scientia), and “Love of Virtue” (Virtus) in the various diplomatic roles they hope to play in the world of work.',
        specificObjectivesGroups: [
          {
            heading: null,
            items: [
              'To provide professional training for students who will be future officers and personnel of the different diplomatic and consular offices of the Republic of the Philippines.',
              'To provide the students with an intensive study of international policies, implementing guidelines, and various levels of human relationships; thus, enhancing their knowledge, competencies, skills, and values.',
              'To immerse Foreign Service faculty members on current innovations and trends through active research seminars, colloquia, workshops, and training, and membership with local and international professional organizations.',
              'To provide review classes on government examinations for Foreign Service graduates.',
            ],
          },
        ],
        pilo: [],
        peo: [],
        attributes: [
          {
            heading: 'Graduate Attributes — GLOBALS',
            acronym: 'GLOBALS',
            letters: [
              { letter: 'G', title: 'Globally Minded' },
              { letter: 'L', title: 'Leadership-Oriented' },
              { letter: 'O', title: 'Open to Diversity' },
              { letter: 'B', title: 'Bridge Builder' },
              { letter: 'A', title: 'Analytical' },
              { letter: 'L', title: 'Lifelong Learner' },
              { letter: 'S', title: 'Service-Oriented' },
            ],
            statement: 'Foreign Service graduates are GLOBALS who foster international understanding, diplomatic leadership, intercultural competence, and public service.',
          },
        ],
        careers: [
          'Diplomat / Foreign Service Officer',
          'International Relations Specialist',
          'Embassy or Consular Staff',
          'Political Analyst',
          'International Trade Specialist',
          'Immigration Officer',
          'Customs Officer',
          'Humanitarian or NGO Worker',
          'International Business Consultant',
          'Public Relations Officer',
          'Research Analyst',
          'Translator or Interpreter',
          'Travel and Tourism Officer',
          'Intelligence Analyst',
          'Policy Adviser',
          'International Program Coordinator',
          'Journalist or Foreign Correspondent',
          'Professor or Instructor in International Studies',
        ],
        degrees: [
          { name: 'Bachelor of Science in Foreign Service', years: FOUR_YEARS },
        ],
      },
    ],
  },

  {
    slug: 'college-of-business-administration',
    name: 'College of Business Administration',
    shortName: 'Business Administration',
    level: 'Undergraduate',
    founded: '1922–1923',
    officeIndex: 4,
    banner: img('banner-business.jpg'),
    logo: img('logo-business.jpg'),
    recognition: PACUCOA,
    leaders: [
      {
        name: 'Prof. Hans Alexander A. de Leon',
        role: 'Dean, College of Business Administration & Accountancy',
        photo: img('dean-hans-de-leon.jpg'),
      },
    ],
    summary: 'Equips business leaders, accountants, and executives across six BSBA majors, BS Accountancy, and CPA review.',
    units: [
      {
        id: 'business-administration',
        title: 'College of Business Administration & Accountancy',
        about: [
          'The College of Business Administration of the University opened in the school year 1922–23. It aims: (1) to train business leaders and executives prepared to cope with the manifold problems of business and industry brought about by the dislocation of Philippine economy; (2) to help in the stabilization of the national economic system; (3) to give an essential cultural background and a thorough familiarity with general business facts, principles, and practices which are necessary in preparing for effective business administration and leadership; and (4) to develop resourcefulness and independence of thinking in the analysis of business facts and problems.',
          'After his release from foreign domination in 1946, the Filipino has become fully cognizant of the imperative need for broadening his sphere of economic activities, and of taking greater participation in the industrial and commercial development of his country. Now more vigorous and economically militant than ever before, he has become realistic of the fact that he cannot remain indifferent to his economic welfare and allow foreign minds and capital to monopolize the country’s industrial and commercial resources. Conscious of this economic awakening, the College of Business Administration of the University of Manila has been leaving no stone unturned to help produce minds trained to cope with the needs of the country’s development. This college offers the following major fields of studies, namely Accounting, Banking and Finance, Management, Marketing and Economics. It is now staffed with more qualified professors and better library and other facilities.',
          'In recognition of the quality standards and practices of the College of Business Administration and Accountancy, the Philippine Association of Colleges and Universities-Commission on Accreditation or PACUCOA, a member of the Federation of Accrediting Agencies in the Philippines or FAAP, conferred Level II Re-accreditation status to its B.S. Business Administration program.',
        ],
        generalObjectives:
          'The College of Business Administration aims to produce outstanding business leaders, executives and practitioners in the various fields of expertise, imbued with a deep love of country, love of science and love of virtue (“Patria, Scientia et Virtus”), fully equipped with the much needed positive attitude, knowledge, skills and competencies with which to brave the challenges of business and industry in both government and non-government sectors, deeply committed to give their share in developing the community, the nation and the world as a whole.',
        specificObjectivesGroups: [
          {
            heading: null,
            items: [
              'To provide students with a solid foundation on the fundamental concepts, facts, theories, principles and practices of modern business administration and leadership along with a thorough cultural background of where and how business and industry operate.',
              'To develop skills and competencies in the various fields of Business Administration, namely Accounting, Banking and Finance, Management, Marketing and Economics integrating the human values of integrity, honesty, love of country, and love of virtue in the learning process.',
              'To provide true-to-life exposures to business students in matters concerning major issues, realities, problems and challenges in the local, national and international scenes; thus, preparing them to brave these very challenges in their future world of work.',
              'To develop resourcefulness, initiative, and aggressiveness in the students as well as independence of thinking within the highest levels of ethical standards in business and industry.',
              'To equip students with the latest trends and updates in the use of communication and information technology in the business world to prepare them for a wider exposure and continuing learning experiences in the global market.',
            ],
          },
        ],
        piloIntro: 'Upon successful completion of the Bachelor of Science in Business Administration program, graduates shall be able to:',
        pilo: [
          'Demonstrate ethical leadership and social responsibility by making sound business decisions that uphold integrity, sustainability, inclusiveness, and good corporate governance.',
          'Apply management principles and business theories in planning, organizing, leading, controlling, and evaluating organizational resources to achieve strategic objectives.',
          'Analyze local and global business environments using critical, analytical, and systems thinking to develop evidence-based solutions to complex organizational challenges.',
          'Develop innovative and entrepreneurial strategies that create value, promote competitiveness, and respond to emerging economic, technological, and societal trends.',
          'Utilize digital technologies, business analytics, and information systems to improve organizational performance, decision-making, and operational efficiency.',
          'Conduct business research using appropriate qualitative and quantitative methods to support strategic planning, policy formulation, innovation, and continuous organizational improvement.',
          'Communicate effectively through oral, written, digital, and interpersonal communication in multicultural, interdisciplinary, and professional environments.',
          'Collaborate effectively in diverse teams by demonstrating leadership, professionalism, emotional intelligence, conflict resolution, and project management skills.',
          'Design and implement sustainable business strategies that integrate financial, marketing, operations, human resource, and corporate social responsibility considerations while complying with legal and regulatory requirements.',
          'Demonstrate lifelong learning and professional development by adapting to technological advancements, industry changes, global trends, and emerging business practices through continuous learning and innovation.',
          'Practice responsible citizenship by contributing to community development, nation-building, environmental stewardship, and inclusive economic growth in accordance with the University’s ideals of Patria, Scientia et Virtus.',
          'Exhibit global competence by applying international business perspectives, cross-cultural understanding, ethical decision-making, and strategic thinking in local and international business environments.',
        ],
        peo: [
          {
            title: 'Professional Competence',
            description: 'Demonstrate professional competence in business administration, accountancy, and related disciplines by applying technical knowledge, analytical skills, strategic thinking, and sound decision-making to address organizational and industry challenges in accordance with national and international standards.',
          },
          {
            title: 'Ethical Leadership and Corporate Responsibility',
            description: 'Practice their professions with integrity, accountability, professionalism, and social responsibility while upholding ethical standards, good corporate governance, and the University of Manila’s ideals of Patria, Scientia et Virtus.',
          },
          {
            title: 'Innovation, Research, and Entrepreneurship',
            description: 'Utilize research, innovation, digital technologies, and entrepreneurial thinking to improve organizational performance, create sustainable business solutions, and contribute to economic growth and community development.',
          },
          {
            title: 'Leadership and Global Business Engagement',
            description: 'Demonstrate leadership, effective communication, teamwork, and collaborative skills in multidisciplinary and multicultural environments while contributing to organizational success in local and global business settings.',
          },
          {
            title: 'Lifelong Learning and Professional Development',
            description: 'Pursue continuous professional development, advanced studies, industry certifications, and lifelong learning while adapting to emerging business trends, technological innovations, regulatory changes, and global market demands.',
          },
        ],
        attributes: [
          {
            heading: 'BSBA — EXECUTIVES',
            acronym: 'EXECUTIVES',
            letters: [
              { letter: 'E', title: 'Entrepreneurial Mindset' },
              { letter: 'X', title: 'eXcellence in Professional Practice' },
              { letter: 'E', title: 'Ethical and Social Responsibility' },
              { letter: 'C', title: 'Collaborative Leadership' },
              { letter: 'U', title: 'Understanding of Business and Industry Trends' },
              { letter: 'T', title: 'Transformative Decision-Making' },
              { letter: 'I', title: 'Innovative Thinking' },
              { letter: 'V', title: 'Visionary Leadership' },
              { letter: 'E', title: 'Effective Communication' },
              { letter: 'S', title: 'Strategic Management Competence' },
            ],
            statement: 'BSBA graduates are EXECUTIVES who exemplify entrepreneurial thinking, ethical conduct, collaborative leadership, innovation, strategic management, and professional excellence in advancing organizational and societal goals.',
          },
          {
            heading: 'Accountancy — TRUSTEES',
            acronym: 'TRUSTEES',
            letters: [
              { letter: 'T', title: 'Trustworthy' },
              { letter: 'R', title: 'Responsible' },
              { letter: 'U', title: 'Upright' },
              { letter: 'S', title: 'Strategic Thinker' },
              { letter: 'T', title: 'Technology-Enabled' },
              { letter: 'E', title: 'Ethical' },
              { letter: 'E', title: 'Excellence-Driven' },
              { letter: 'S', title: 'Service-Oriented' },
            ],
            statement: 'BSA graduates are TRUSTEES who uphold the highest standards of integrity, responsibility, ethical conduct, professional excellence, and stewardship in the management of financial information and organizational resources.',
          },
        ],
        careers: [
          'Business Manager',
          'Marketing Officer / Manager',
          'Human Resource Officer',
          'Financial Analyst',
          'Account Executive',
          'Sales Representative / Manager',
          'Operations Manager',
          'Entrepreneur / Business Owner',
          'Bank Officer',
          'Administrative Officer',
          'Customer Service Manager',
          'Project Coordinator / Manager',
          'Procurement or Supply Chain Officer',
          'Retail Manager',
          'Management Trainee',
          'Business Consultant',
          'Digital Marketing Specialist',
          'Corporate Trainer',
        ],
        degrees: [
          {
            name: 'Bachelor of Science in Business Administration',
            majors: [
              'Business Economics',
              'Marketing Management',
              'Operations Management',
              'Human Resource Development Management',
              'Financial Management',
              'Financial Accounting',
            ],
            years: FOUR_YEARS,
          },
          { name: 'Bachelor of Science in Accountancy', years: FOUR_YEARS },
          { name: 'CPA Board Review and Accounting Refresher Course', note: 'Other Programs' },
        ],
      },
    ],
  },

  {
    slug: 'college-of-criminology',
    name: 'College of Criminology',
    shortName: 'College of Criminology',
    level: 'Undergraduate',
    founded: 'July 1, 1963',
    officeIndex: 9,
    banner: img('banner-criminology.jpg'),
    logo: img('logo-criminology.jpeg'),
    recognition: ACSCU,
    leaders: [
      {
        name: 'Mario Angelo E. Paquidao',
        role: 'Dean, College of Criminology',
        photo: null,
      },
      {
        name: 'Anthony A. Mondejar',
        role: 'Assistant Dean, College of Criminology | Director for Discipline',
        photo: img('asst-anthony-mondejar.jpg'),
      },
      {
        name: 'Prof. Paul B. Leviste',
        role: 'Program Director, College of Criminology',
        photo: img('dir-paul-leviste.jpg'),
      },
    ],
    summary: 'Interdisciplinary criminal justice, forensic science, and public safety training upholding honor and the rule of law.',
    units: [
      {
        id: 'criminology',
        title: 'College of Criminology',
        about: [
          'The College of Criminology of the University of Manila was opened on July 1, 1963, and is one of the most populous colleges of this University. Its four-year curriculum is patterned after the leading curricula of the leading colleges and universities in the United States and Europe offering criminal justice and public safety. However, it is modified to suit the standards of law enforcement agencies in the Philippines.',
          'As society continues to grow, so does the need for this career and the understanding of how and why such behavior occurs. The B.S. Criminology program stresses an interdisciplinary study of criminal justice in the Philippines. Those interested in careers in criminal justice, crime prevention, child behavioral problems, adolescent delinquency or effective intervention will find this degree extremely valuable.',
          'In recognition of the quality standards and practices of the College, the Association of Christian Schools, Colleges, and Universities or ACSCU-AAI, a member of the Federation of Accrediting Agencies in the Philippines or FAAP, conferred Level I Formal Accreditation status to the B.S. Criminology program of the College.',
        ],
        generalObjectives:
          'The University of Manila College of Criminology commits itself to the empowerment of men and women who are morally and physically fit and are desirous to dedicate themselves to the profession of law enforcement, criminal investigation, scientific crime detection and detective service work. It further aims to produce professionals and leaders who will not only maintain the peace and order situation of the respective communities they will serve, but who will at all times manifest Love of Country (Patria), Love of Science (Scientia) and Love of Virtue (Virtus) in the various crucial roles they will play in making their fellow Filipinos live a peaceful and productive community life.',
        specificObjectivesGroups: [
          {
            heading: null,
            items: [
              'To maintain an adequate system of education in the field of law enforcement work, research, scientific crime detection and progressive system of correction and rehabilitation of offenders of the law;',
              'To provide sufficiently trained personnel who will manage and lead the growing network of law enforcement and peace and order agencies, public and private investigation agencies, security forces, correctional and penal institutions;',
              'To equip young men and women who are committed to render service for the rehabilitation of social offenders with the necessary principles, psychosocial-spiritual and human growth and development and to enable them to effectively and efficiently perform their roles as crisis intervenors.',
            ],
          },
        ],
        piloIntro: 'Upon successful completion of the Bachelor of Science in Criminology program, graduates shall be able to:',
        pilo: [
          'Demonstrate comprehensive knowledge of criminology and criminal justice by applying theories, principles, and practices in crime prevention, law enforcement, criminal investigation, forensic science, corrections, and public safety.',
          'Conduct criminological and interdisciplinary research using appropriate qualitative and quantitative research methods to analyze crime trends, criminal behavior, victimization, and evidence-based approaches to crime prevention and criminal justice.',
          'Apply criminal law, evidence, criminal procedure, and relevant special laws in the investigation, prevention, detection, and resolution of crimes while observing due process and the rule of law.',
          'Utilize criminalistics and forensic science techniques in crime scene processing, evidence collection, preservation, laboratory examination, and forensic analysis in accordance with legal and professional standards.',
          'Promote public safety, crime prevention, and community security by designing, implementing, and evaluating programs that strengthen community engagement, disaster preparedness, and crime reduction initiatives.',
          'Demonstrate ethical leadership, professionalism, and respect for human rights by upholding integrity, accountability, social justice, gender sensitivity, and victim welfare in all areas of criminal justice practice.',
          'Apply digital technologies and modern investigative tools including crime mapping, information systems, cybercrime awareness, digital evidence management, and data analytics to enhance criminal justice operations.',
          'Communicate effectively through oral, written, and digital communication in English and Filipino while preparing professional reports, investigative documents, legal records, and research outputs.',
          'Collaborate effectively with multidisciplinary and multicultural teams by demonstrating leadership, teamwork, conflict resolution, and effective coordination with law enforcement agencies, courts, correctional institutions, local government units, and community organizations.',
          'Develop and implement correctional, rehabilitation, and restorative justice programs that support offender reintegration, victim assistance, and community-based crime prevention while promoting public trust and social responsibility.',
          'Engage in lifelong learning, innovation, and continuous professional development by adapting to emerging technologies, evolving legal frameworks, international standards, and contemporary issues in criminology and criminal justice.',
          'Exemplify patriotism and responsible citizenship by embodying the University of Manila’s ideals of Patria, Scientia et Virtus through competent, ethical, and compassionate service that contributes to peace, justice, public safety, and national development.',
        ],
        peo: [
          {
            title: 'Professional Competence',
            description: 'Demonstrate competence and professionalism in the practice of criminology by applying knowledge and skills in law enforcement, criminal investigation, forensic science, crime prevention, public safety, corrections, and criminal justice administration in accordance with national and international standards.',
          },
          {
            title: 'Ethical Leadership and Public Service',
            description: 'Exhibit integrity, accountability, respect for human rights, and ethical leadership while providing responsive, impartial, and community-oriented service consistent with the University of Manila’s ideals of Patria, Scientia et Virtus.',
          },
          {
            title: 'Research, Innovation, and Problem Solving',
            description: 'Conduct and utilize criminological research, data analytics, and evidence-based practices to address crime, improve criminal justice operations, and contribute to public safety, policy development, and community well-being.',
          },
          {
            title: 'Community Engagement and Nation-Building',
            description: 'Collaborate effectively with government agencies, law enforcement organizations, private institutions, and local communities in promoting crime prevention, restorative justice, peace and order, disaster resilience, and sustainable community development.',
          },
          {
            title: 'Lifelong Learning and Career Advancement',
            description: 'Pursue continuous professional development, lifelong learning, advanced studies, and relevant professional certifications while adapting to emerging technologies, legal developments, and innovations in criminology and criminal justice.',
          },
        ],
        attributes: [
          {
            heading: 'Outstanding Attributes — ENFORCERS',
            acronym: 'ENFORCERS',
            intro: 'Graduates of the University of Manila’s College of Criminology are prepared to serve with honor, discipline, and a strong commitment to justice. Trained to uphold the law and protect communities, they embody the values of public trust, ethical leadership, and global awareness in law enforcement and allied fields.',
            letters: [
              { letter: 'E', title: 'Ethical', detail: 'Upholds integrity, fairness, and strong moral principles in every action and decision.' },
              { letter: 'N', title: 'Noble', detail: 'Guided by a deep sense of duty, honor, and public service in maintaining peace and order.' },
              { letter: 'F', title: 'Firm', detail: 'Demonstrates strength and decisiveness in enforcing the law while respecting human rights.' },
              { letter: 'O', title: 'Observant', detail: 'Highly perceptive and attentive to detail, essential for investigations and public safety.' },
              { letter: 'R', title: 'Resilient', detail: 'Stays strong and composed under pressure, able to handle high-stress and critical situations.' },
              { letter: 'C', title: 'Competent', detail: 'Well-trained and knowledgeable in criminological theories, procedures, and practical applications.' },
              { letter: 'E', title: 'Empowered', detail: 'Prepared to take initiative and make informed decisions in pursuit of justice and security.' },
              { letter: 'R', title: 'Responsible', detail: 'Accountable for actions, decisions, and the trust placed in them by society.' },
              { letter: 'S', title: 'Strategic', detail: 'Applies tactical and analytical thinking in solving crimes, managing risks, and planning operations.' },
            ],
            statement: 'As ENFORCERS, Criminology graduates stand as symbols of integrity, courage, and professionalism — ready to lead in local and international arenas of peacekeeping, investigation, and criminal justice.',
          },
        ],
        careers: [
          'Police Officer',
          'Criminal Investigator / Detective',
          'Correctional Officer',
          'Probation or Parole Officer',
          'Forensic Investigator',
          'Crime Laboratory Technician',
          'Security Officer / Manager',
          'Fire Officer',
          'Jail Officer',
          'Border or Immigration Officer',
          'Customs Officer',
          'Private Investigator',
          'Intelligence Officer',
          'Traffic Enforcement Officer',
          'Cybercrime Investigator',
          'Loss Prevention Officer',
          'Criminology Instructor',
          'Public Safety Officer',
        ],
        degrees: [
          { name: 'Bachelor of Science in Criminology', years: FOUR_YEARS },
        ],
      },
    ],
  },

  {
    slug: 'college-of-computer-science',
    name: 'College of Computer Science',
    shortName: 'Computer Science',
    level: 'Undergraduate',
    founded: null,
    officeIndex: 3,
    banner: img('banner-cs.jpg'),
    logo: img('logo-cs.png'),
    recognition: ACSCU,
    leaders: [
      {
        name: 'Richard D. de Leon',
        role: 'Dean, College of Computer Science & Engineering',
        photo: img('dean-richard-de-leon.jpg'),
      },
    ],
    summary: 'Advances software engineering, algorithms, AI, databases, and computing research to build modern digital solutions.',
    units: [
      {
        id: 'computer-science',
        title: 'College of Computer Science and Information Technology',
        about: [
          'Welcome to the College of Computer Science and Information Technology of The University of Manila. We’re committed to advancing the state of the art in Computer Science and Information Technology, and to providing a challenging and exciting education for our students.',
          'Faculty members maintain active programs of research and publication in computer vision, programming languages, machine learning, databases, modeling and simulation, and the theory of computation.',
          'We offer academic programs leading to the degree of Bachelor of Science in Computer Science, and Associate in Computer Technology. Our students have the opportunity to carry out independent study and to collaborate with faculty on research projects.',
        ],
        generalObjectives:
          'The University of Manila College of Computer Science aims to produce technological and scientifically empowered professionals, computer science experts and leaders whose orientation, knowledge and training, are within global standards, who shall be committed to share their expertise with the various sectors of the academic community and the community at large, ever motivated to share their concepts, their technological skills, their persons to everyone embedded in the UM trilogy of ideals: Love of Country (Patria), Love of Science (Scientia), and Love of Virtue (Virtus).',
        specificObjectivesGroups: [
          {
            heading: null,
            items: [
              'To equip students with the basic concepts, principles, and scientific techniques in information communications technology, its operation, language and design.',
              'To empower would-be computer science professionals with the latest trends, techniques and global developments in information technology/computer science, to enable them to respond to the needs of education, business and industry.',
              'To prepare would-be information technology/computer science graduates with the latest trends, techniques, and developments in computer technology and a solid foundation on the various languages, programs, and systems to enable them to perform with confidence the varied tasks that may be expected of them in the world of work.',
            ],
          },
        ],
        piloIntro: 'Upon successful completion of the Bachelor of Science in Computer Science program, graduates shall be able to:',
        pilo: [
          'Apply knowledge of computing, mathematics, algorithms, and computer science theories to identify, analyze, formulate, and solve complex computing problems using appropriate computational principles.',
          'Design, develop, implement, test, and evaluate computing-based solutions that meet specified functional and non-functional requirements while adhering to industry standards and best practices.',
          'Analyze, model, and optimize computing systems through the application of algorithms, software engineering principles, artificial intelligence, data structures, databases, operating systems, networking, and emerging computing technologies.',
          'Conduct computing research and innovation by applying appropriate qualitative and quantitative research methods, data analysis techniques, and scientific inquiry to address real-world computing challenges.',
          'Utilize modern computing tools, programming languages, software development frameworks, cloud technologies, data analytics, cybersecurity practices, and intelligent systems to develop secure, scalable, efficient, and sustainable computing solutions.',
          'Communicate effectively through technical reports, software documentation, research papers, presentations, and professional interactions with multidisciplinary teams, clients, and stakeholders.',
          'Function effectively as a leader or collaborative member of multidisciplinary and multicultural teams by demonstrating professionalism, project management, leadership, adaptability, and interpersonal competence throughout the software development life cycle.',
          'Demonstrate ethical, legal, and professional responsibility by adhering to computing standards, intellectual property rights, cybersecurity principles, privacy regulations, data protection laws, and professional codes of ethics.',
          'Evaluate the societal, cultural, environmental, economic, and global impacts of computing technologies and develop innovative, inclusive, accessible, and sustainable digital solutions that contribute to national development and global competitiveness.',
          'Apply entrepreneurial thinking and project management principles in developing technology-driven products, software solutions, start-up ventures, and digital innovations that address industry and community needs.',
          'Engage in lifelong learning, continuous professional development, and technological innovation by adapting to emerging trends such as artificial intelligence, machine learning, cloud computing, big data, cybersecurity, Internet of Things (IoT), blockchain, and quantum computing.',
          'Exemplify patriotism, integrity, excellence, innovation, and service by embodying the University of Manila’s ideals of Patria, Scientia et Virtus and applying computing knowledge and skills to improve society, promote digital transformation, and contribute to nation-building.',
        ],
        peo: [
          {
            title: 'Professional Competence',
            description: 'Demonstrate excellence in the computing profession by applying computer science principles, software development methodologies, algorithms, data structures, artificial intelligence, data analytics, and emerging technologies to develop innovative, secure, and efficient computing solutions that address industry and societal needs.',
          },
          {
            title: 'Ethical Leadership and Professional Responsibility',
            description: 'Practice the computing profession with integrity, accountability, professionalism, and respect for legal, ethical, cybersecurity, privacy, and intellectual property standards while exemplifying the University of Manila’s ideals of Patria, Scientia et Virtus.',
          },
          {
            title: 'Research, Innovation, and Technological Advancement',
            description: 'Conduct and apply research, innovation, and evidence-based problem-solving to develop technology-driven solutions, contribute to scientific and technological advancement, and support digital transformation in organizations and communities.',
          },
          {
            title: 'Leadership, Collaboration, and Industry Engagement',
            description: 'Demonstrate leadership and effective collaboration in multidisciplinary and multicultural teams by applying project management, communication, entrepreneurship, and organizational skills in the successful development and implementation of computing solutions.',
          },
          {
            title: 'Lifelong Learning and Global Competence',
            description: 'Pursue continuous professional development, lifelong learning, advanced studies, industry certifications, and international best practices while adapting to emerging technologies, global computing standards, and the rapidly evolving digital landscape.',
          },
        ],
        attributes: [
          {
            heading: 'Graduate Attributes — ANALYSTS',
            acronym: 'ANALYSTS',
            letters: [
              { letter: 'A', title: 'Analytical Thinker' },
              { letter: 'N', title: 'Novel Innovator' },
              { letter: 'A', title: 'Adaptive Professional' },
              { letter: 'L', title: 'Lifelong Learner' },
              { letter: 'Y', title: 'Yield-Focused Problem Solver' },
              { letter: 'S', title: 'Systems-Oriented Designer' },
              { letter: 'T', title: 'Technology-Driven Leader' },
              { letter: 'S', title: 'Socially Responsible Citizen' },
            ],
            statement: 'BSCS graduates are ANALYSTS who apply analytical thinking, innovation, adaptability, and technological expertise to design effective computing solutions while demonstrating leadership, ethical responsibility, and a commitment to lifelong learning.',
          },
        ],
        careers: [
          'Software Developer / Engineer',
          'Web Developer',
          'Mobile Application Developer',
          'Systems Analyst',
          'Database Administrator',
          'Cybersecurity Specialist',
          'Network Administrator',
          'Data Analyst',
          'Artificial Intelligence (AI) Developer',
          'Game Developer',
          'Cloud Computing Specialist',
          'IT Support Specialist',
          'Computer Programmer',
          'UI/UX Designer',
          'DevOps Engineer',
          'Research and Development Specialist',
          'Technology Consultant',
          'Computer Science Instructor or Professor',
        ],
        degrees: [
          { name: 'Bachelor of Science in Computer Science', years: FOUR_YEARS },
          { name: 'Associate in Computer Technology', note: '2-year program' },
        ],
      },
    ],
  },

  {
    slug: 'college-of-liberal-arts',
    name: 'College of Liberal Arts',
    shortName: 'College of Liberal Arts',
    level: 'Undergraduate',
    founded: '1920–1921',
    officeIndex: 11,
    banner: img('banner-liberal-arts.jpg'),
    logo: img('logo-liberal-arts.png'),
    recognition: ACSCU,
    leaders: [
      {
        name: 'Maria Elizabeth D. Borces',
        role: 'Dean, College of Liberal Arts',
        photo: img('dean-maria-elizabeth-borces.jpg'),
      },
    ],
    summary: 'Grounds critical thinkers across Political Science, History, Economics, Public Administration, English, and Japanese Language.',
    units: [
      {
        id: 'liberal-arts',
        title: 'College of Liberal Arts',
        about: [
          'The College of Liberal Arts of the University of Manila was opened in the school year 1920–1921. It teaches not only the courses traditionally embraced by the humanities and social sciences but also trains the students in the skills of a liberal education: learning, reading and writing, and thinking critically in the broad fields of liberal learning — the arts, science, society, philosophy, and religion.',
          'Specifically, through a balanced curriculum and a varied but unified program of extra-curricular activities, it aims: to train students in correct and creative thinking, judicious appraisal of contemporary problems, effective communication and aesthetic as well as ethical discrimination of values; to give a wide and intensive cultural background preparatory to later professional training in Law, Education, Foreign Service, Business Administration, Public Administration, Military Science or in any other field; to acquaint the students with the significant facts, basic and unifying principles as well as the chief methods of research in the four major areas of human knowledge, namely, the Natural and Social Sciences, Mathematics and the Humanities (with Philosophy, the integrating master science, included); and to interest students in the study of research possibilities that are relevant to conditions prevailing in our country.',
          'On August 3, 2003, the University created history once more, as it received a government permit to offer a four-year Bachelor of Arts in Cultural Languages major in Japanese Language, making the University of Manila the very first institution of higher learning to offer a degree program in Japanese Language.',
        ],
        generalObjectives:
          'The University of Manila College of Liberal Arts aims to provide a preparation for life that is full of meaning and purpose, rich, productive and serviceable through academic programs that are geared towards the total formation of every learner guided by the 3 UM Ideals: Love of Country (Patria), Love of Science (Scientia), and Love of Virtue (Virtus).',
        specificObjectivesGroups: [
          {
            heading: null,
            items: [
              'To provide a broad, solid and integrated general education which equips students with intellectual skills, knowledge, attitudes and habits necessary for them to become caring, productive and enlightened citizens in a democratic society.',
              'To develop professionally trained and competent men and women with a solid foundation in the Arts and Sciences; equipped with an inquiring mind, well-trained faculty members who are proficient in the scientific, mathematical, social, and logical thinking and philosophical skills to enable them to address the pressing need of the country in science and technology.',
              'To train students in correct and creative thinking, judicious appraisal of contemporary problems, effective communication and aesthetic, as well as ethical inculcation of values;',
              'To provide students with an in-depth and intensive socio-cultural background in order to widen the horizon of future professionals in the field of Law, Education, Business Administration, Public Administration, Criminology and other disciplines.',
              'To empower students with the significant facts, basic unifying principles, as well as the various methods, processes and techniques of research in the four major areas of human knowledge, namely: Natural Science, Social Science, Mathematics, Humanities and Philosophy.',
            ],
          },
        ],
        piloIntro: 'Upon successful completion of a bachelor’s degree program under the College of Liberal Arts, graduates shall be able to:',
        pilo: [
          'Demonstrate comprehensive knowledge of the humanities, social sciences, and liberal arts disciplines by applying relevant theories, concepts, and interdisciplinary perspectives to understand individuals, society, culture, and global issues.',
          'Apply critical, analytical, and creative thinking in examining complex social, cultural, political, historical, and ethical issues and in developing evidence-based, innovative, and socially responsive solutions.',
          'Conduct scholarly research using appropriate qualitative, quantitative, and mixed research methodologies while observing ethical standards in the collection, analysis, interpretation, and dissemination of information.',
          'Communicate effectively in oral, written, visual, and digital forms using English and Filipino, demonstrating clarity, professionalism, intercultural competence, and audience awareness.',
          'Utilize information and communication technologies (ICT), digital tools, and information resources to support research, communication, collaboration, lifelong learning, and professional practice.',
          'Demonstrate leadership, collaboration, and interpersonal competence by working effectively in multidisciplinary and multicultural teams while promoting inclusivity, respect, and shared responsibility.',
          'Practice ethical, socially responsible, and culturally responsive decision-making by upholding integrity, human dignity, diversity, gender sensitivity, social justice, and respect for human rights in academic, professional, and community settings.',
          'Analyze local, national, and global issues from multidisciplinary perspectives and recommend policies, programs, or initiatives that contribute to sustainable development, social transformation, and nation-building.',
          'Apply entrepreneurial, organizational, and project management skills in developing innovative initiatives, community programs, advocacy projects, and professional endeavors relevant to their chosen discipline.',
          'Demonstrate global competence by appreciating cultural diversity, engaging in intercultural dialogue, and responding effectively to the opportunities and challenges of an interconnected world.',
          'Engage in lifelong learning, professional development, and continuous self-improvement by adapting to emerging knowledge, technologies, societal changes, and professional standards.',
          'Exemplify the University of Manila’s ideals of Patria, Scientia et Virtus by serving the nation with integrity, advancing knowledge through scholarship, and promoting virtue, compassion, and responsible citizenship in professional and community life.',
        ],
        peo: [
          {
            title: 'Professional Competence',
            description: 'Demonstrate competence in their respective liberal arts disciplines by applying critical thinking, effective communication, interdisciplinary knowledge, and analytical skills in professional practice, public service, research, education, media, business, or other related fields.',
          },
          {
            title: 'Ethical Leadership and Social Responsibility',
            description: 'Exhibit integrity, professionalism, respect for human dignity, cultural sensitivity, and ethical leadership while promoting social justice, responsible citizenship, and the University of Manila’s ideals of Patria, Scientia et Virtus.',
          },
          {
            title: 'Research, Innovation, and Community Engagement',
            description: 'Conduct and apply scholarly research, creative inquiry, and evidence-based practices to address social, cultural, political, and community issues, contributing to sustainable development and nation-building.',
          },
          {
            title: 'Leadership, Collaboration, and Global Citizenship',
            description: 'Demonstrate leadership and effective collaboration in multidisciplinary and multicultural environments by engaging with diverse communities, organizations, and institutions at the local, national, and international levels.',
          },
          {
            title: 'Lifelong Learning and Professional Development',
            description: 'Pursue lifelong learning, graduate studies, professional certifications, and continuous personal and professional development while adapting to emerging knowledge, technological advancements, and the evolving demands of the workplace and society.',
          },
        ],
        attributes: [
          {
            heading: 'Graduate Attributes — HUMANIST',
            acronym: 'HUMANIST',
            letters: [
              { letter: 'H', title: 'Holistic Thinker' },
              { letter: 'U', title: 'Understanding of Diversity' },
              { letter: 'M', title: 'Mindful' },
              { letter: 'A', title: 'Analytical' },
              { letter: 'N', title: 'Noble in Character' },
              { letter: 'I', title: 'Inquisitive' },
              { letter: 'S', title: 'Socially Responsible' },
              { letter: 'T', title: 'Transformative' },
            ],
            statement: 'Liberal Arts graduates are HUMANISTS who embody intellectual curiosity, ethical citizenship, cultural awareness, and transformative leadership.',
          },
        ],
        careers: [
          'Teacher or Educator',
          'Writer or Author',
          'Journalist',
          'Public Relations Officer',
          'Human Resource Officer',
          'Social Worker',
          'Research Assistant / Analyst',
          'Content Creator',
          'Customer Service Representative',
          'Administrative Officer',
          'Marketing Assistant',
          'Translator or Interpreter',
          'Community Development Officer',
          'Government Employee',
          'Event Coordinator',
          'Legal Assistant / Paralegal',
          'Media and Communications Specialist',
          'Liberal Arts Instructor or Professor',
        ],
        degrees: [
          {
            name: 'Bachelor of Arts',
            majors: [
              'Political Science',
              'History',
              'Economics',
              'Public Administration',
              'English',
            ],
            years: FOUR_YEARS,
          },
          {
            name: 'Bachelor of Arts in Cultural Languages (Specialization in Japanese Language)',
            years: FOUR_YEARS,
          },
        ],
      },
    ],
  },

  {
    slug: 'college-of-law',
    name: 'College of Law',
    shortName: 'College of Law',
    level: 'Undergraduate',
    founded: 'March 12, 1919',
    officeIndex: 8,
    banner: img('banner-law.jpg'),
    logo: photo('seal'),
    recognition: ACSCU,
    leaders: [
      {
        name: 'Atty. Joe-Santos B. Bisquera',
        role: 'Dean, College of Law',
        photo: img('dean-joe-santos-bisquera.jpg'),
      },
    ],
    summary: 'Over a century of Bar topnotchers, public servants, and principled legal education since 1919.',
    units: [
      {
        id: 'law',
        title: 'College of Law',
        about: [
          'The preservation of high ideals has always been — in the history of every institution — a glorious tradition. This is so because it is in this intellectual inheritance where the worth of a college is put into test. Thus, the College of Law of the University of Manila can be mightily proud of her past which is studded with meritorious achievements.',
          'On March 12, 1919, the College of Law was organized and was given government recognition on November 1, 1920. It was formally incorporated into the University during the academic year 1921–1922. Barely after two years of its founding, the College of Law caught public attention and gained popular acclaim when two of its graduates: Pablo Payawal, who later became a prominent law practitioner, and Jose Carlos, who became a Judge, copped the first and second places, respectively, in the 1920 Bar Examinations.',
          'Three years later, former Civil Service Commissioner Amado Del Rosario and Cipriano Primicias, who became a majority floor leader in the defunct Senate and who was one of the vice-presidential nominees for the 1961 national elections, followed suit by garnering the second and sixth places, respectively, in the 1922 Bar Examinations. And during the three years that followed, the graduates of the college easily hurdled the Bar with 100 percent passing average. This achievement of the college was so impressive that the pre-war Tribune and Philippine Herald newspapers were all praises for the University of Manila.',
          'In 1933, Lope Quimbo, Manuel Alvero, and Guillermo Blanco became the first, second, and tenth placers in the Bar Examinations respectively. In 1936, the college again produced another batch of topnotchers where Teodorico Martin was the sixth placer who became the Dean of the College of Law of San Sebastian Recoletos-Manila and University of the East.',
          'Again, in 1937, Sixto Domondon copped the tenth place in the Bar Examinations. To continue, in 1938, Emmanuel Pelaez who was to become Vice-President of the Philippines, led that year’s Bar Examinations “elite” by copping the first place. With Emmanuel Pelaez there were also two topnotchers, namely Rodegelio Jalandoni, sixth placer, and Pedro Bacerro, the seventh placer in the Bar Examinations. In 1940, the college again had a fourth placer in the Bar, in the person of Delfin De Vera.',
          'During the post-war years, the College of Law reasserted its bar supremacy by producing topnotchers. In 1948, Jose M. Evangelista, who was to become ambassador, placed second and established a record high rating of 95.04 percent. Moreover, this feat was duplicated in 1949 by Dominador R. Aytona who also captured the second place. Senator Aytona became a vice-presidential nominee in 1961 under the Nacionalista Party banner. Two years later, in 1951, Vicente Acsay kept up the excellent performance of the college by notching the first place in the Bar Examinations. The good showing of the college continued, for in 1953, Leonardo Amores, who was to become the illustrious faculty member of the college, hit the same spot with the highest rating of 95.03 percent.',
          'Up to the present year, the College of Law graduates fared very well in the Bar Examinations with ratings above the national passing percentage. In 2006, the College of Law graduates obtained a 75 percent passing grade in the Bar Examinations, again proving the quality of education being sustained throughout the years by the University of Manila.',
        ],
        generalObjectives:
          'The University of Manila College of Law professes to produce men and women who will be staunch advocates of democratic principles and convictions, deeply committed to the improvement of the quality of life of people through honest, sincere and humane practice of the law profession, as they shall address socio-cultural, economic, political, educational, moral issues, problems, and concerns based on the highest standards of the UM tradition of “Love of Country” (Patria), “Love of Science” (Scientia), and “Love of Virtue” (Virtus).',
        specificObjectivesGroups: [
          {
            heading: null,
            items: [
              'To provide the would-be law practitioners with a solid foundation not only of knowledge and skills in the practice of the profession, but a strong hierarchy of human values, virtues, convictions and principles and a highly positive attitude towards life which give them courage and strength as they shall brave the challenges of the law profession in their world of work.',
              'To create programs for the students to be leaders of sterling character.',
              'To establish ways and means to improve the delivery system and practices of the Philippine legal system and jurisprudence.',
              'To help raise the standards of the law profession in the Philippines by preparing lawyers who will bring honor to the country.',
            ],
          },
        ],
        pilo: [],
        peo: [],
        attributes: [],
        careers: [],
        degrees: [
          { name: 'Bachelor of Laws (4 Years)', years: FOUR_YEARS },
          { name: 'Bar Refresher Course' },
          { name: 'Bar Review Program' },
        ],
      },
    ],
  },

  {
    slug: 'school-of-graduate-studies',
    name: 'School of Graduate Studies',
    shortName: 'Graduate Studies',
    level: 'Graduate',
    founded: '1933–1934',
    officeIndex: 6,
    banner: photo('c-memorial-hall'),
    logo: photo('seal'),
    recognition: ACSCU,
    leaders: [
      {
        name: 'Dr. Maria Corazon Ramon L. de los Santos',
        role: 'Director, Department of Graduate Studies',
        photo: null,
      },
    ],
    summary: 'Eight doctoral and master’s programs advancing research, leadership, law, education, business, and public governance.',
    units: [
      {
        id: 'graduate-studies',
        title: 'The School of Graduate Studies',
        about: [
          'Eight post-graduate courses are under the Graduate School of The University of Manila. The course leading to the degree of Master of Arts in Education was opened in the school year 1933–34; the course leading to the degree of Master of Laws in the school year 1941–42; the courses leading to the degree of Master of Arts in History and Master of Arts in Political Science in July 1951; and the course leading to the degree of Master of Public Administration in the first semester of school year 1966–67.',
          'The Graduate School continued to grow; in answer to the clarion call of the 90’s, three new graduate programs were opened namely: Doctor of Education, Doctor of Public Administration and Master of Business Administration.',
          'The Graduate School was established to provide an opportunity for students desirous of increasing their knowledge through research and classroom lectures conducted on an advanced level. Seminars and forums are also part of the curriculum. Due to the desire of the University to maintain a high standard in this Department, the records of applicants are thoroughly screened for their scholastic achievements before they are admitted as graduate students.',
          'Administration: The Graduate School is administered by the Director of Graduate School assisted by the Dean of the College concerned, and by the head of the department in which the student is majoring.',
          'Purpose: The Graduate School shall acquaint the students with the demands of the country and direct their attention to present-day problems. It shall provide them with thorough instruction to carry on methodological research so that such demands may be met practically and such problems solved. It shall require of the students a high degree of skill and a notable standard of learning so that findings may serve as new contributions to the progress of Philippine education.',
        ],
        generalObjectives:
          'The Graduate School commits itself to continuing empowerment of professionals in the various curricular programs it offers, competent and dedicated experts who, deeply anchored in the University’s trilogy of Ideals: “Love of Country” (Patria), “Love of Science” (Scientia), and “Love of Virtue” (Virtus) are ready to respond to the needs of the various communities they serve.',
        specificObjectivesGroups: [
          {
            heading: null,
            items: [
              'To develop competent professionals who can engage in outcomes-based inquiry and who can stimulate, encourage and maintain functional, productive research in different disciplines;',
              'To provide practitioners in the business, education and public administration fields opportunities to upgrade their competencies through higher levels of studies and training to broaden and deepen their orientation and make them fully confident in the performance of their multi-faceted roles as leaders in their respective organizations and disciplines.',
              'To acquaint the students with the demands of the country and direct their attention to present-day problems.',
              'To provide them with thorough instruction to carry on methodological research so that such demands may be met practically and such problems solved.',
              'To provide opportunities for the students to conduct studies and/or create or design programs that will contribute to the enhancement of the intellectual, scientific, social and moral aspects of their fellowmen.',
            ],
          },
        ],
        pilo: [],
        peo: [],
        attributes: [],
        careers: [],
        degrees: [
          { name: 'Doctor of Education', years: FOUR_YEARS },
          { name: 'Doctor of Public Administration', years: FOUR_YEARS },
          { name: 'Master of Business Administration', years: FOUR_YEARS },
          { name: 'Master of Laws', years: FOUR_YEARS },
          { name: 'Master of Public Administration', years: FOUR_YEARS },
          { name: 'Master of Arts in Education', years: FOUR_YEARS },
          { name: 'Master of Arts in Political Science', years: FOUR_YEARS },
          { name: 'Master of Arts in History', years: FOUR_YEARS },
        ],
      },
    ],
  },

  {
    slug: 'elementary-and-high-school',
    name: 'Elementary and High School',
    shortName: 'Elementary & High School',
    level: 'Basic Education',
    founded: '1914–1915',
    officeIndex: 7,
    banner: photo('c-basic-ed'),
    logo: photo('seal'),
    recognition: null,
    leaders: [
      {
        name: 'Dr. Lourdes D. Sabile',
        role: 'Principal, Elementary and High School Department',
        photo: img('principal-lourdes-sabile.jpg'),
      },
    ],
    summary: 'The University’s oldest academic unit, nurturing moral, spiritual, and intellectual foundations since 1914–1915.',
    units: [
      {
        id: 'basic-education',
        title: 'Elementary and High School Department',
        about: [
          'The High School and Elementary Department of The University of Manila is considered the oldest unit of this one hundred year old institution of learning, having been opened in the school year 1914–1915. It was started with the purpose of affording an economical opportunity to the youths of Manila and other parts of the Philippines to obtain a thorough education at pre-collegiate levels. It is operated with the cooperation of the College of Education, closely identified with progressive educational trends in the country.',
          'The High School and Elementary Department is housed in a modern four-story reinforced concrete building located at the Doña Patricia Building. A spacious lobby at the ground floor may be utilized for playground and recreation purposes. Physical Education classes are held at the new Physical Education Building, whose construction reflects the University’s vibrance and relevance as an educational institution attuned to the needs of the 21st century.',
          'Character development is stressed not only in the classrooms but also in all aspects of the curricular and extra-curricular programs participated in by the students. The Department is aware of the fact that majority of the students enrolled in the Elementary and High School levels are in the most critical period of their lives, that of adolescence. Hence, every opportunity is given the students to improve themselves morally, spiritually, and intellectually. Through a well conducted guidance program, students are encouraged to face the future unafraid.',
        ],
        generalObjectives: '',
        specificObjectivesGroups: [],
        pilo: [],
        peo: [],
        attributes: [],
        careers: [],
        degrees: [
          { name: 'Elementary Department', note: 'Pre-collegiate foundational program in cooperation with the College of Education.' },
          { name: 'High School Department', note: 'Housed in the four-story Doña Patricia Building with access to the new Physical Education Building.' },
        ],
      },
    ],
  },
]

export const collegeById = (slug) => colleges.find((c) => c.slug === slug)

const programToSlug = {
  'College of Education': 'college-of-education',
  'College of Engineering': 'college-of-engineering',
  'College of Hospitality Management': 'hospitality-foreign-service',
  'School of Foreign Service': 'hospitality-foreign-service',
  'College of Business Administration': 'college-of-business-administration',
  'College of Criminology': 'college-of-criminology',
  'College of Computer Science': 'college-of-computer-science',
  'College of Liberal Arts': 'college-of-liberal-arts',
  'College of Law': 'college-of-law',
  'Elementary': 'elementary-and-high-school',
  'High School': 'elementary-and-high-school',
}

export const collegeForProgram = (item) => {
  if (!item) return undefined
  if (item.graduate) return collegeById('school-of-graduate-studies')
  return collegeById(programToSlug[item.name])
}
