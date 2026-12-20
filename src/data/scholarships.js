// Official scholarships, discounts, incentives, and board performance data from https://www.um.edu.ph/academics/scholarships/

const collegeImg = (file) => `${import.meta.env.BASE_URL}photos/colleges/${file}`

export const scholarshipsOverview = {
  intro:
    'With competitive tuition fees ranging from approximately ₱10,000 to ₱15,000 per semester for many programs, flexible payment options, and more than 100 years of educational excellence, the University of Manila provides quality, affordable higher education. Through experienced faculty, industry-relevant programs, and a strong commitment to academic excellence, UM empowers students to achieve their academic and career goals without the burden of high tuition costs.',
  tabs: [
    { id: 'new-student', label: 'New Student' },
    { id: 'term', label: 'Term Scholarships' },
    { id: 'other', label: 'Other Scholarships' },
    { id: 'discounts', label: 'Discounts' },
    { id: 'incentives', label: 'Incentives' },
  ],
  newStudent: {
    heading: 'New Student Scholarships',
    items: [
      {
        title: 'Valedictorians',
        award: '1 Academic Year (2 Semesters)',
        detail: 'Valedictorians are granted free tuition fees for a period of one academic year (2 semesters).',
      },
      {
        title: 'Salutatorians',
        award: 'One-Half Academic Year (1 Semester)',
        detail: 'Salutatorians are granted free tuition fees for a period of one-half academic year (one semester).',
      },
    ],
    note: 'Both scholarships may be extended, provided that recipients meet the conditions set by the Scholarship Committee.',
  },
  termScholarships: {
    heading: 'Term Scholarships for College Students',
    intro:
      'One and one-half scholarships are granted every semester to students who obtain the two highest averages under the following conditions:',
    brackets: [
      { range: '94 – 99', label: 'For Full Scholarship' },
      { range: '91 – 93', label: 'For Partial Scholarship' },
    ],
    weights: [
      { value: '50%', label: 'Academic Average' },
      { value: '25%', label: 'Social Consciousness and Extra Curricular Activities' },
      { value: '25%', label: 'Character' },
    ],
    criteria: [
      'The academic rating will be based on the weighted average of at least 1.75 of the student’s grades, the minimum load depending upon the curriculum of each college for the semester immediately preceding the award.',
      'The social consciousness and character ratings of the prospective scholars will be determined by the pooled appraisal of all faculty members under whom the students took courses during the term in question.',
      'In case of a tie, the same will be broken by splitting the award. In case more than one student qualifies within the first bracket (1.0 – 1.5), the first two highest will be entitled to the full and a half-semester scholarships, respectively.',
      'The University, however, reserves the right to cancel all privileges granted to any holder of a scholarship in case the recipient fails to maintain the required proficiency in the University or live up to the accepted rules of good behavior.',
    ],
  },
  otherScholarships: [
    {
      title: 'Athletics Scholarship',
      benefit: 'Free Tuition + Allowance + Board & Lodging',
      detail: 'This scholarship is particularly extended to basketball players, who are granted free tuition fees with allowance and free board and lodging accommodations.',
    },
    {
      title: 'Caritas Scholarship',
      benefit: '100% Tuition Discount',
      detail: 'Financially challenged but academically deserving students who are recommended by CARITAS are given 100% discounts on tuition fees provided they meet the conditions set by the Scholarship Committee.',
    },
    {
      title: 'Dr. Emily D. De Leon Scholarship Grant',
      benefit: '85%+ Manila Public School Graduates',
      detail: 'Offered to financially challenged but academically deserving students who graduated from the current year and from Manila public schools, with an average grade of 85% and above, and who maintain the average required by the Scholarship Committee.',
    },
    {
      title: 'Faculty Graduate & Post-Graduate Scholarship',
      benefit: '100% Free Tuition',
      detail: 'Faculty members who are undertaking their graduate and/or postgraduate studies are given 100% free tuition fees.',
    },
    {
      title: 'Madame Emiko Yamamoto Scholarship Grant',
      benefit: 'Full Scholarship Grant',
      detail: 'A full scholarship grant given to students with very high grades who maintain a high average grade.',
    },
    {
      title: 'NSC – DECS Scholarship (SYDP, PESFA)',
      benefit: 'Government-Sponsored Grant',
      detail: 'Grantees are sponsored by the National Scholarship Center of the Department of Education, Culture and Sports after qualifying for admission in the University.',
    },
    {
      title: 'Philippine Veterans Administration Grants',
      benefit: 'PVA-Sponsored Grant',
      detail: 'Grantees are sponsored by the Philippine Veterans Administration (PVA) after qualifying for admission in the University. A certification from PVA is required to be presented to the Admission and Accounting Offices.',
    },
    {
      title: 'Subsidy Law (P.D. 451)',
      benefit: 'Statutory Tuition Subsidy',
      detail: 'Granted by the University of Manila to deserving and qualified students in compliance with the “Subsidy Law” or Presidential Decree 451.',
    },
    {
      title: 'University Band Members',
      benefit: 'Free Tuition + Allowance',
      detail: 'Members of the University Band are granted free tuition fees with allowance and are exempted from P.E. and ROTC.',
    },
  ],
  discounts: [
    {
      title: 'Faculty & Employees’ Dependents',
      rate: '100%',
      detail: 'Faculty and employees’ dependents are granted 100% discounts from their tuition fees.',
    },
    {
      title: 'Sibling Discount (3+ Enrolled)',
      rate: '50%',
      detail: 'When three or more brothers and/or sisters are enrolled in the University of Manila, one of them is given a 50% discount from the tuition fee, as well as each succeeding brother or sister.',
    },
    {
      title: 'Special Talents Discount',
      rate: '20% – 50%',
      detail: 'A special discount of about 20% to 50% is given to students with special talents as determined by the Scholarship Committee.',
    },
    {
      title: 'University Choir Members',
      rate: '30%',
      detail: 'University Choir members are given 30% discounts from their tuition fees.',
    },
    {
      title: 'AFP & PNP Personnel',
      rate: '30%',
      detail: 'Officers and enlisted men of the Armed Forces of the Philippines and the Philippine National Police are given a 30% discount from their tuition fees.',
    },
  ],
  incentives: {
    heading: 'Government Board Examination Incentives',
    description:
      'The University of Manila gives cash incentives to graduate students who place in the Top 10 of their respective government board examinations, in addition to a rebate of their Board Review Fee.',
    highlights: [
      { label: 'Cash Incentive', detail: 'Awarded to UM graduates placing in the Top 10 of their respective government licensure examination.' },
      { label: 'Board Review Fee Rebate', detail: 'Full rebate of the Board Review Fee added to the Top 10 board placer cash incentive.' },
    ],
  },
  recognition: {
    intro:
      'The University of Manila is proud to have academic programs accredited at Level IV by the Association of Christian Schools, Colleges and Universities–Accrediting Council, Inc. (ACSCU-ACI) and the Philippine Association of Colleges and Universities Commission on Accreditation (PACUCOA). These accreditations reflect the University’s commitment to academic excellence, quality assurance, continuous improvement, and globally competitive education.',
    seals: [
      { title: 'PACUCOA Level IV Accredited', badge: collegeImg('badge-pacucoa.png') },
      { title: 'ACSCU-ACI Level IV Accredited', badge: collegeImg('badge-acscu.png') },
    ],
    prcTitle: 'PRC Board Examination Performance',
    prcSummary:
      'Awards of recognition were given by the Professional Regulation Commission, Philippine Association of Professional Regulatory Board Members, Inc., Foundation for Outstanding Professionals, Inc., and Philippine Federation of Professional Associations, Inc. to the College of Criminology for obtaining the highest number of board passers for two consecutive academic years (2007–2008 and 2008–2009).',
    prcResults: [
      { rank: '2nd Place', period: 'September 2009', bracket: '50–99 examinees', rate: '84% passed' },
      { rank: '1st Place', period: 'August 2008', bracket: '20–49 examinees', rate: '80% passed' },
      { rank: '1st Place', period: 'March 2008', bracket: '20–49 examinees', rate: '71% passed' },
    ],
  },
}
