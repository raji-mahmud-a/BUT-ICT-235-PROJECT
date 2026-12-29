export const UNIVERSITY_INFO = {
  name: 'Bells University of Technology',
  shortName: 'BellsTech',
  tagline: "Nigeria's First Private University of Technology",
  motto: 'Only the best is good for Bells',
  crestMotto: 'Chords of Knowledge',
  founded: 2004,
  academicStart: '2005/2006',
  founder: 'Chief Olusegun Obasanjo, GCFR',
  foundation: 'The Bells Educational Foundation',
  viceChancellor: 'Prof. Abel Olajide Olorunnisola',
  vcAssumed: 'August 1, 2026',
  address: 'Km 8, Idiroko Road, Benja Village, P.M.B. 1015, Ota, Ogun State, Nigeria',
  shortAddress: 'Km 8, Idiroko Road, Ota, Ogun State',
  phone: '+234 813 932 7665',
  email: 'info@bellsuniversity.edu.ng',
  officialPortal: 'https://www.bellsuniversity.edu.ng',
  officeHours: 'Monday – Friday: 8:00 AM – 5:00 PM WAT',
  vision:
    'To be a world-renowned university that is committed to the development and transformation of society through environment-friendly technologies and other innovations.',
  mission:
    'To discover, disseminate, and apply the knowledge of science and engineering for human well-being and the development of the society.',
  logo: '/images/bells-logo.png',
  mainGate: '/images/bells-main-gate.png',
};

export const HERO_SLIDES = [
  {
    id: 'gate',
    category: 'Welcome to BellsTech',
    title: "Shaping Africa's Next Generation of Innovators",
    subtitle:
      "Nigeria's first private university of technology — uniting rigorous scholarship, practical engineering, and ethical leadership in Ota, Ogun State.",
    image: '/images/bells-main-gate.png',
    alt: 'Main entrance gate of Bells University of Technology in Ota, Ogun State featuring twin golden arches',
    primaryCta: { label: 'Explore Colleges', to: '/colleges' },
    secondaryCta: { label: 'About Bells University', to: '/about' },
  },
  {
    id: 'convocation',
    category: '18th Convocation Ceremonies',
    title: 'Celebrating Excellence: 1,061 Graduates, 114 First-Class Honours',
    subtitle:
      'Anchored on our enduring motto, “Only the best is good for Bells,” our graduates lead industries across engineering, computing, architecture, and enterprise.',
    image: '/images/bells-convocation.png',
    alt: 'Graduating students of Bells University of Technology dressed in gold and brown academic gowns during convocation ceremony',
    primaryCta: { label: 'Read Convocation Story', to: '/news/18th-convocation-1061-graduates-first-class' },
    secondaryCta: { label: 'Admissions Guide', to: '/admissions' },
  },
  {
    id: 'research',
    category: 'Applied Science & Discovery',
    title: 'Hands-On Research Built for Real-World Impact',
    subtitle:
      'Ranked 7th overall in Nigeria in the 2026 Times Higher Education Impact Rankings, advancing sustainable technology, clean energy, and food security.',
    image: '/images/bells-science-lab.jpg',
    alt: 'Researchers conducting experiments inside a modern Bells University of Technology science laboratory',
    primaryCta: { label: 'Discover Our Research', to: '/research' },
    secondaryCta: { label: 'Campus Facilities', to: '/campus-life' },
  },
];

export const GATEWAY_CARDS = [
  {
    title: 'Undergraduate',
    subtitle: '40+ NUC-accredited B.Eng., B.Tech., B.Sc. & B.Agric. degrees',
    to: '/colleges',
    icon: 'graduation',
    accent: 'from-[#082A4A] to-[#17669A]',
  },
  {
    title: 'Postgraduate',
    subtitle: 'PGD, M.Sc., MBA, M.Phil. & Ph.D. research programmes',
    to: '/colleges/postgraduate-studies',
    icon: 'book',
    accent: 'from-[#28734F] to-[#28734F]',
  },
  {
    title: 'Admissions Info',
    subtitle: 'UTME, Direct Entry, Transfer & tuition-free initiatives',
    to: '/admissions',
    icon: 'compass',
    accent: 'from-[#C6A13B] to-[#C6A13B]',
  },
  {
    title: 'Visit Campus',
    subtitle: 'Explore our Ota campus, contact offices & directions',
    to: '/contact',
    icon: 'map',
    accent: 'from-[#263747] to-[#082A4A]',
  },
];

export const KEY_STATS = [
  { value: 2004, suffix: '', label: 'Year Established', sublabel: 'First private tech university in Nigeria', plain: true },
  { value: 7, suffix: '', label: 'Academic Colleges', sublabel: 'Including Computing & Postgraduate Studies' },
  { value: 40, suffix: '+', label: 'Accredited Programmes', sublabel: 'NUC & COREN-approved disciplines' },
  { value: 7, suffix: 'th', label: 'in Nigeria (THE 2026)', sublabel: 'Times Higher Education Impact Rankings' },
  { value: 1061, suffix: '', label: '18th Convocation', sublabel: 'Graduands including 114 First-Class Honours' },
  { value: 1900, suffix: '+', label: '21st Matriculation', sublabel: 'Newly admitted undergraduate scholars' },
];

export const COLLEGES = [
  {
    slug: 'engineering',
    code: 'COLENG',
    name: 'College of Engineering',
    shortName: 'Engineering',
    tagline: 'Designing resilient infrastructure, intelligent machines, and sustainable systems.',
    description:
      'COLENG delivers COREN-approved and NSE-recognised professional engineering education that blends deep mathematical theory with workshop fabrication, laboratory experimentation, and mandatory industrial training.',
    image: '/images/engineering-students.webp',
    fallbackImage: '/images/engineering-workshop.webp',
    accreditation: 'NUC & COREN Accredited',
    duration: '5 Years (B.Eng.)',
    departments: [
      {
        name: 'Civil & Environmental Engineering',
        programmes: [
          { name: 'Civil Engineering', degree: 'B.Eng.', duration: '5 Years', tuitionFree: false },
        ],
      },
      {
        name: 'Electrical, Electronics & Computer Engineering',
        programmes: [
          { name: 'Computer Engineering', degree: 'B.Eng.', duration: '5 Years', tuitionFree: false },
          { name: 'Electrical and Electronics Engineering', degree: 'B.Eng.', duration: '5 Years', tuitionFree: false },
          { name: 'Telecommunications Engineering', degree: 'B.Eng.', duration: '5 Years', tuitionFree: false },
        ],
      },
      {
        name: 'Mechanical, Mechatronics & Biomedical Engineering',
        programmes: [
          { name: 'Mechanical Engineering', degree: 'B.Eng.', duration: '5 Years', tuitionFree: false },
          { name: 'Mechatronics Engineering', degree: 'B.Eng.', duration: '5 Years', tuitionFree: false },
          { name: 'Biomedical Engineering', degree: 'B.Eng.', duration: '5 Years', tuitionFree: false },
        ],
      },
    ],
    highlights: [
      'Home to the overall best graduating student at the 17th Convocation (4.94 CGPA, Computer Engineering).',
      'Two faculty members recognised among the Top 2% Scientists in the World in Engineering (2026).',
      'Dedicated robotics, electronics, thermodynamics, fluid mechanics, and CAD/CAM laboratories.',
    ],
  },
  {
    slug: 'computing',
    code: 'COLCOMP',
    name: 'College of Computing',
    shortName: 'Computing',
    tagline: 'Driving software innovation, cybersecurity, data intelligence, and digital transformation.',
    description:
      'Established in compliance with National Universities Commission (NUC) guidelines, the College of Computing concentrates Bells University’s strengths in software engineering, intelligent systems, cybersecurity, and data science into one dedicated academic powerhouse.',
    image: '/images/students-collaboration.jpg',
    fallbackImage: '/images/students-classroom.jpg',
    accreditation: 'NUC Accredited',
    duration: '4 Years (B.Tech.)',
    departments: [
      {
        name: 'Computer Science & Software Systems',
        programmes: [
          { name: 'Computer Science', degree: 'B.Tech.', duration: '4 Years', tuitionFree: false },
          { name: 'Software Engineering', degree: 'B.Tech.', duration: '4 Years', tuitionFree: false },
        ],
      },
      {
        name: 'Information Systems, Security & Analytics',
        programmes: [
          { name: 'Information Technology', degree: 'B.Tech.', duration: '4 Years', tuitionFree: false },
          { name: 'Cyber Security', degree: 'B.Tech.', duration: '4 Years', tuitionFree: false },
          { name: 'Data Science', degree: 'B.Tech.', duration: '4 Years', tuitionFree: false },
        ],
      },
    ],
    highlights: [
      'Newly formalised standalone college preparing graduates for global tech and AI ecosystems.',
      'Project-driven curriculum spanning cloud computing, full-stack systems, and ethical security.',
      'Strong industry mentorship, hackathons, and SIWES industrial placements.',
    ],
  },
  {
    slug: 'natural-applied-sciences',
    code: 'COLNAS',
    name: 'College of Natural and Applied Sciences',
    shortName: 'Natural Sciences',
    tagline: 'Foundational discovery across biological, chemical, mathematical, and physical sciences.',
    description:
      'COLNAS equips scientists and technologists with rigorous analytical skills and hands-on laboratory proficiency, bridging fundamental science with industrial biotechnology, materials science, and applied analytics.',
    image: '/images/bells-science-lab.jpg',
    fallbackImage: '/images/science-students.jpg',
    accreditation: 'NUC Accredited',
    duration: '4 Years (B.Sc. / B.Tech.)',
    departments: [
      {
        name: 'Biological Sciences',
        programmes: [
          { name: 'Microbiology', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
          { name: 'Biotechnology', degree: 'B.Tech.', duration: '4 Years', tuitionFree: false },
        ],
      },
      {
        name: 'Chemical & Food Sciences',
        programmes: [
          { name: 'Biochemistry', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
          { name: 'Industrial Chemistry', degree: 'B.Sc.', duration: '4 Years', tuitionFree: true },
        ],
      },
      {
        name: 'Physical & Mathematical Sciences',
        programmes: [
          { name: 'Physics with Electronics', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
          { name: 'Applied Mathematics', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
          { name: 'Statistics', degree: 'B.Sc.', duration: '4 Years', tuitionFree: true },
          { name: 'Applied Geophysics', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
          { name: 'Medical Physics', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
        ],
      },
    ],
    highlights: [
      'Features strategic tuition-free undergraduate tracks in Industrial Chemistry and Statistics.',
      'Well-equipped wet chemistry, microbiology, molecular biology, and electronics laboratories.',
      'Direct research synergy with Nigeria’s manufacturing, pharmaceutical, and energy sectors.',
    ],
  },
  {
    slug: 'environmental-sciences',
    code: 'COLENVS',
    name: 'College of Environmental Sciences',
    shortName: 'Environmental Sciences',
    tagline: 'Designing sustainable cities, architecture, and resilient built environments.',
    description:
      'COLENVS houses six distinguished departments focused on the creative planning, architectural design, valuation, geospatial mapping, and sustainable construction of the modern human environment.',
    image: '/images/architecture-graduates.jpg',
    fallbackImage: '/images/architecture-model.jpg',
    accreditation: 'NUC & Professional Bodies',
    duration: '4–5 Years (B.Sc. / B.Tech.)',
    departments: [
      {
        name: 'Architecture & Planning',
        programmes: [
          { name: 'Architecture', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
          { name: 'Urban and Regional Planning', degree: 'B.Tech.', duration: '5 Years', tuitionFree: false },
          { name: 'Environmental Management', degree: 'B.Tech.', duration: '4 Years', tuitionFree: false },
        ],
      },
      {
        name: 'Construction & Built Asset Management',
        programmes: [
          { name: 'Building Technology', degree: 'B.Tech.', duration: '5 Years', tuitionFree: false },
          { name: 'Estate Management', degree: 'B.Tech.', duration: '5 Years', tuitionFree: false },
          { name: 'Quantity Surveying', degree: 'B.Tech.', duration: '5 Years', tuitionFree: false },
          { name: 'Surveying and Geoinformatics', degree: 'B.Tech.', duration: '5 Years', tuitionFree: false },
        ],
      },
    ],
    highlights: [
      'Studio-based design culture emphasizing eco-friendly tropical architecture and smart cities.',
      'GIS, remote sensing, and precision surveying fieldwork across Ogun and Lagos States.',
      'Prepares graduates for registration with ARCON, NIOB, NIESV, NIQS, NITP, and SURCON.',
    ],
  },
  {
    slug: 'food-agricultural-science',
    code: 'COLFAST',
    name: 'College of Food, Agricultural Science and Technology',
    shortName: 'Food & Agriculture',
    tagline: 'Advancing food security, nutrition science, and technology-driven agribusiness.',
    description:
      'COLFAST champions sustainable agriculture, post-harvest innovation, human nutrition, and commercial food processing tailored to West Africa’s growing population and agro-industrial economy.',
    image: '/images/food-technology.webp',
    fallbackImage: '/images/students-lab.jpg',
    accreditation: 'NUC Accredited',
    duration: '4–5 Years (B.Tech. / B.Sc. / B.Agric.)',
    departments: [
      {
        name: 'Food Science & Technology',
        programmes: [
          { name: 'Food Technology', degree: 'B.Tech.', duration: '5 Years', tuitionFree: false },
          { name: 'Nutrition and Dietetics', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
        ],
      },
      {
        name: 'Agriculture & Agricultural Technology',
        programmes: [
          { name: 'Agriculture (Agronomy)', degree: 'B.Agric.', duration: '5 Years', tuitionFree: true },
          { name: 'Agriculture (Agribusiness)', degree: 'B.Agric.', duration: '5 Years', tuitionFree: true },
          { name: 'Agriculture (Fisheries & Animal Sciences)', degree: 'B.Agric.', duration: '5 Years', tuitionFree: true },
        ],
      },
    ],
    highlights: [
      'Includes tuition-free agricultural technology options supporting national food security.',
      'Home to the Dolapo Coker Award winner for Best Female Food Science & Technology Graduate in Nigeria.',
      'Modern pilot food-processing units, nutrition labs, and campus demonstration farms.',
    ],
  },
  {
    slug: 'management-sciences',
    code: 'COLMANS',
    name: 'College of Management Sciences',
    shortName: 'Management Sciences',
    tagline: 'Cultivating principled economists, financial leaders, and tech-savvy executives.',
    description:
      'COLMANS integrates core economics, accounting, finance, and business strategy with technology management — producing agile graduates who thrive at the intersection of commerce and innovation.',
    image: '/images/lecture-hall-wide.jpg',
    fallbackImage: '/images/students-classroom.jpg',
    accreditation: 'NUC Accredited',
    duration: '4 Years (B.Sc.)',
    departments: [
      {
        name: 'Economics, Accounting & Finance',
        programmes: [
          { name: 'Accounting', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
          { name: 'Economics', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
          { name: 'Finance and Banking', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
        ],
      },
      {
        name: 'Business Administration & Management Technology',
        programmes: [
          { name: 'Business Administration', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
          { name: 'Human Resource Management', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
          { name: 'Marketing', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
          { name: 'Project Management Technology', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
          { name: 'Transport Management & Logistics', degree: 'B.Sc.', duration: '4 Years', tuitionFree: false },
        ],
      },
    ],
    highlights: [
      'Strong alignment with ICAN, ACCA, CIPM, NIM, and Chartered Institute of Logistics pathways.',
      'Hands-on case studies in entrepreneurship, business analytics, and project delivery.',
      'Prepares ethical corporate leaders and venture founders across Africa.',
    ],
  },
  {
    slug: 'postgraduate-studies',
    code: 'CPGS',
    name: 'College of Postgraduate Studies',
    shortName: 'Postgraduate Studies',
    tagline: 'Deepening expertise through advanced coursework, executive degrees, and original research.',
    description:
      'The College of Postgraduate Studies coordinates Postgraduate Diplomas (PGD), Master’s degrees (M.Sc., M.Eng., M.Tech., MBA), M.Phil., and Doctoral (Ph.D.) programmes across Bells University’s academic colleges.',
    image: '/images/lecture-speaker.webp',
    fallbackImage: '/images/lecture-hall-wide.jpg',
    accreditation: 'NUC Accredited',
    duration: '12–36 Months',
    departments: [
      {
        name: 'Postgraduate Diplomas & Master’s',
        programmes: [
          { name: 'Postgraduate Diploma (Engineering, Sciences & Management)', degree: 'PGD', duration: '12 Months', tuitionFree: false },
          { name: 'Master of Business Administration', degree: 'MBA', duration: '18–24 Months', tuitionFree: false },
          { name: 'Master of Science / Technology / Engineering', degree: 'M.Sc. / M.Eng.', duration: '18–24 Months', tuitionFree: false },
        ],
      },
      {
        name: 'Doctoral & Research Degrees',
        programmes: [
          { name: 'Master of Philosophy', degree: 'M.Phil.', duration: '18–24 Months', tuitionFree: false },
          { name: 'Doctor of Philosophy across Disciplines', degree: 'Ph.D.', duration: '36 Months', tuitionFree: false },
        ],
      },
    ],
    highlights: [
      'Flexible academic pathways designed for working professionals, scholars, and researchers.',
      'Active research mentorship culminating in conferences such as BUMARC and inaugural lectures.',
      'Access to modern university laboratories, digital library repositories, and supervisory panels.',
    ],
  },
];

export const ALL_PROGRAMMES = COLLEGES.flatMap((college) =>
  college.departments.flatMap((dept) =>
    dept.programmes.map((prog) => ({
      ...prog,
      collegeSlug: college.slug,
      collegeCode: college.code,
      collegeName: college.shortName,
      department: dept.name,
    }))
  )
);

export const NEWS_ARTICLES = [
  {
    slug: '18th-convocation-1061-graduates-first-class',
    category: 'Convocation',
    date: 'November 2026',
    readTime: '4 min read',
    featured: true,
    image: '/images/bells-convocation.png',
    alt: 'Bells University of Technology graduates seated in gold and brown convocation gowns',
    title: '18th Convocation: Bells University Graduates 1,061 Students with 114 First-Class Honours',
    excerpt:
      'Vice-Chancellor Prof. Abel Olajide Olorunnisola celebrated an outstanding graduating cohort alongside the formalisation of the College of Computing.',
    body: [
      'Bells University of Technology marked another defining chapter in its history at the 18th Convocation Ceremonies in Ota, Ogun State, awarding degrees to a total of 1,061 graduands across its academic colleges.',
      'Of the graduating class, an impressive 114 scholars earned First-Class honours — underscoring the university’s sustained commitment to rigorous teaching, continuous assessment, and mentorship anchored on its motto, “Only the best is good for Bells.”',
      'Addressing graduands, parents, council members, and visiting dignitaries, Vice-Chancellor Prof. Abel Olajide Olorunnisola highlighted the institution’s expanding global footprint, strategic laboratory upgrades, and the establishment of the dedicated College of Computing to meet rising demand for software, cybersecurity, and data talent.',
      'The ceremonies followed the landmark 20th-anniversary 17th Convocation in November 2025, where Computer Engineering graduate Miss Oduwaiye Ifeoluwa Lois emerged overall best graduating student with a 4.94 CGPA.',
    ],
  },
  {
    slug: 'the-impact-rankings-2026-seventh-nigeria',
    category: 'Rankings',
    date: 'June 2026',
    readTime: '3 min read',
    featured: true,
    image: '/images/science-students.jpg',
    alt: 'Science students conducting an experiment in a Bells University laboratory',
    title: 'BellsTech Debuts 7th Overall in Nigeria in 2026 Times Higher Education Impact Rankings',
    excerpt:
      'Out of over 309 Nigerian universities evaluated, Bells University earned 7th nationally and 6th among private institutions for SDG impact.',
    body: [
      'In a historic milestone for Nigeria’s first private university of technology, Bells University of Technology debuted at 7th overall in Nigeria — and 6th among private universities — in the 2026 Times Higher Education (THE) Sustainability Impact Rankings.',
      'The international ranking assesses universities against the United Nations Sustainable Development Goals (SDGs), examining research output, institutional stewardship, community outreach, and environmental teaching.',
      'Beyond the university-wide ranking, two engineering professors — Prof. Sunday Oyedepo and Prof. Fayomi — were featured among the Top 2% Scientists in the World in their discipline, strengthening BellsTech’s reputation for applied engineering research.',
      'University leadership reaffirmed its mission to deepen collaborative research in clean energy, sustainable infrastructure, food systems, and digital inclusion.',
    ],
  },
  {
    slug: 'new-vice-chancellor-prof-abel-olorunnisola',
    category: 'Leadership',
    date: 'August 2026',
    readTime: '3 min read',
    featured: true,
    image: '/images/bells-founder-leadership.png',
    alt: 'Founder Chief Olusegun Obasanjo alongside Bells University of Technology leadership',
    title: 'Prof. Abel Olajide Olorunnisola Assumes Office as Vice-Chancellor',
    excerpt:
      'Building on a transformative decade of growth under Prof. Jeremiah O. Ojediran, BellsTech enters a new era focused on global competitiveness and research funding.',
    body: [
      'On August 1, 2026, Professor Abel Olajide Olorunnisola formally assumed office as the Vice-Chancellor of Bells University of Technology, succeeding Professor Jeremiah Oludele Ojediran following a widely celebrated ten-year tenure.',
      'Upon taking office, Prof. Olorunnisola outlined a strategic vision centred on strengthening research infrastructure, deepening industry-academia partnerships, and advocating robust funding to accelerate global competitiveness across Nigerian higher education.',
      'The university community and The Bells Educational Foundation — founded by former President Chief Olusegun Obasanjo — expressed confidence that the new administration will propel BellsTech to even greater heights in technology education and sustainable innovation.',
    ],
  },
  {
    slug: 'college-of-computing-established-nuc',
    category: 'Academics',
    date: 'September 2026',
    readTime: '3 min read',
    featured: false,
    image: '/images/students-collaboration.jpg',
    fallbackImage: '/images/students-classroom.jpg',
    alt: 'Bells University students collaborating around a table during a practical session',
    title: 'Bells University Formalises Standalone College of Computing (COLCOMP)',
    excerpt:
      'Aligned with NUC guidelines, the new college unites Computer Science, Software Engineering, IT, Cyber Security, and Data Science.',
    body: [
      'In strict compliance with National Universities Commission (NUC) core curriculum benchmarks, Bells University of Technology has formally established its dedicated College of Computing.',
      'Previously housed within the College of Natural and Applied Sciences, computing programmes now operate with dedicated faculty leadership, expanded laboratories, and sharper industry focus.',
      'Prospective students can pursue B.Tech. degrees in Computer Science, Software Engineering, Information Technology, Cyber Security, and Data Science — preparing graduates for high-impact careers across software engineering, cloud infrastructure, and digital defence.',
    ],
  },
  {
    slug: '21st-matriculation-ceremony-1900-scholars',
    category: 'Campus',
    date: 'January 2026',
    readTime: '2 min read',
    featured: false,
    image: '/images/lecture-hall-wide.jpg',
    alt: 'New students seated inside a Bells University lecture hall during orientation',
    title: '21st Matriculation Ceremony Welcomes 1,900 New Scholars to Ota Campus',
    excerpt:
      'Newly admitted undergraduate students took the matriculation oath and were encouraged to uphold discipline, curiosity, and academic excellence.',
    body: [
      'Bells University of Technology formally inducted 1,900 newly admitted undergraduate students during its 21st Matriculation Ceremony held on Saturday, January 17, 2026.',
      'Presiding over the ceremony, university management congratulated parents and freshmen while reiterating the institution’s zero-tolerance policy toward examination malpractice, cultism, and campus misconduct.',
      'Students were urged to make full use of the university’s laboratories, library resources, innovation hubs, and faculty mentorship programmes throughout their academic journey.',
    ],
  },
  {
    slug: 'nifst-dolapo-coker-award-bumarc-2026',
    category: 'Research',
    date: 'May 2026',
    readTime: '3 min read',
    featured: false,
    image: '/images/nifst-award.jpeg',
    alt: 'Fariat Damilola Hamzat holding the Dolapo Coker Award certificate at the NIFST conference',
    title: 'BellsTech Celebrates BUMARC 2026, 10th Inaugural Lecture & National NIFST Award',
    excerpt:
      'From national food science honours to a decade of multidisciplinary research exchange, 2026 highlights the depth of Bells University scholarship.',
    body: [
      'Scholars and students at Bells University of Technology earned widespread recognition across national and institutional platforms in 2026.',
      'At the Nigerian Institute of Food Science and Technology (NIFST) conference, Miss Fariat Damilola Hamzat won the prestigious Dolapo Coker Award as the Best Female Food Science and Technology Graduate in Nigeria.',
      'On campus, the university successfully hosted BUMARC 2026 — celebrating a decade of multidisciplinary research excellence — alongside its 10th Inaugural Lecture delivered by Prof. John Abiodun Daramola.',
    ],
  },
];

export const UPCOMING_EVENTS = [
  {
    day: '05',
    month: 'OCT',
    year: '2026',
    title: '2026/2027 Academic Session Resumes',
    location: 'Bells University Campus, Ota',
    time: '8:00 AM WAT',
    category: 'Resumption',
  },
  {
    day: '19',
    month: 'OCT',
    year: '2026',
    title: 'Screening & Documentation for Returning 200 Level Students',
    location: 'University Health Centre & Halls of Residence',
    time: '8:30 AM WAT',
    category: 'Student Affairs',
  },
  {
    day: '30',
    month: 'OCT',
    year: '2026',
    title: 'Mandatory Multidrug Screening Closes',
    location: 'Bells University Health Centre',
    time: '2:00 PM WAT',
    category: 'Health Services',
  },
];

export const MILESTONES = [
  {
    year: '2004',
    title: 'Establishment & Vision',
    description:
      'Founded by The Bells Educational Foundation under Chief Olusegun Obasanjo as Nigeria’s first private university of technology.',
  },
  {
    year: '2005',
    title: 'Academic Take-Off',
    description:
      'Admitted pioneer cohort for the 2005/2006 academic session on the serene Ota campus in Ogun State.',
  },
  {
    year: '2009',
    title: 'First Convocation & Accreditation Milestone',
    description:
      'Graduated pioneer technologists and secured expanding NUC and professional engineering accreditations.',
  },
  {
    year: '2025',
    title: '20th Anniversary & 17th Convocation',
    description:
      'Celebrated two decades of technological impact with 794 first-degree graduands and a 4.94 CGPA top scholar.',
  },
  {
    year: '2026',
    title: 'Global Ranking, COLCOMP & New Leadership',
    description:
      'Debuted 7th in Nigeria in THE Impact Rankings, launched the College of Computing, welcomed Prof. Abel Olorunnisola as VC, and graduated 1,061 students.',
  },
];

export const LEADERSHIP_PROFILES = [
  {
    name: 'Chief Olusegun Obasanjo, GCFR',
    role: 'Founder & Proprietor',
    detail: 'Former President of Nigeria and Chairman, The Bells Educational Foundation.',
  },
  {
    name: 'Prof. Abel Olajide Olorunnisola',
    role: 'Vice-Chancellor',
    detail: 'Assumed office on August 1, 2026, championing global competitiveness and research funding.',
  },
  {
    name: 'Prof. Jeremiah Oludele Ojediran',
    role: 'Immediate Past Vice-Chancellor',
    detail: 'Led a transformative ten-year tenure of infrastructure, ranking, and academic expansion.',
  },
];

export const RESEARCH_THEMES = [
  {
    title: 'Renewable Energy & Sustainable Engineering',
    description:
      'Smart power systems, solar integration, thermal optimisation, and eco-friendly materials designed for West African industry.',
    college: 'COLENG',
  },
  {
    title: 'Artificial Intelligence, Data & Cybersecurity',
    description:
      'Applied machine learning, secure network architectures, software engineering reliability, and digital public infrastructure.',
    college: 'COLCOMP',
  },
  {
    title: 'Food Security, Nutrition & Biotechnology',
    description:
      'Post-harvest preservation, functional foods, agronomy innovation, and microbial biotechnology addressing regional nutrition.',
    college: 'COLFAST & COLNAS',
  },
  {
    title: 'Resilient Cities & Tropical Architecture',
    description:
      'Climate-responsive building design, geospatial urban planning, sustainable construction materials, and asset valuation.',
    college: 'COLENVS',
  },
  {
    title: 'Industrial Chemistry & Applied Sciences',
    description:
      'Environmental remediation, green synthesis, biomedical physics, statistical modelling, and geophysical exploration.',
    college: 'COLNAS',
  },
  {
    title: 'Enterprise, Logistics & Policy Innovation',
    description:
      'Supply chain resilience, sustainable agribusiness economics, financial inclusion, and technology management.',
    college: 'COLMANS',
  },
];

export const ADMISSIONS_FAQS = [
  {
    question: 'Does Bells University require JAMB / UTME for undergraduate admission?',
    answer:
      'Yes. UTME candidates are required to sit for the JAMB examination, meet the approved cut-off mark, and possess at least five O’Level credit passes (including English Language and Mathematics) in relevant subjects in not more than two sittings.',
  },
  {
    question: 'Are tuition-free programmes really available?',
    answer:
      'Bells University offers designated tuition-free undergraduate tracks in strategic national priority areas — including Industrial Chemistry, Statistics, and Agriculture & Agricultural Technology (Agronomy, Agribusiness, Fisheries & Animal Sciences). Verify current session terms on the official portal.',
  },
  {
    question: 'Can I transfer into Bells University or apply via Direct Entry?',
    answer:
      'Yes. Direct Entry candidates with A-Levels, JUPEB, OND, or HND qualifications, as well as inter-university transfer students in good academic standing, are eligible to apply into 200-level or appropriate academic levels.',
  },
  {
    question: 'How do I complete an official application?',
    answer:
      'This website provides an informational overview of Bells University of Technology. To submit an official application, view current fee schedules, or access student services, please visit the official university portal at bellsuniversity.edu.ng.',
  },
  {
    question: 'Are Bells University engineering and science degrees accredited?',
    answer:
      'Yes. All undergraduate and postgraduate programmes are accredited by the National Universities Commission (NUC), with engineering programmes additionally recognised by COREN and the Nigerian Society of Engineers (NSE).',
  },
];

export const CAMPUS_FACILITIES = [
  {
    title: 'Interactive Lecture Theatres',
    description:
      'Spacious, well-ventilated lecture halls and seminar rooms where faculty combine board work, digital presentations, and open discussion.',
    image: '/images/lecture-hall-wide.jpg',
    fallbackImage: '/images/bells-lecture-hall.png',
    tag: 'Teaching',
  },
  {
    title: 'Science & Research Laboratories',
    description:
      'Teaching and research laboratories for chemistry, biology, physics, food science, and engineering, equipped for practical discovery and final-year projects.',
    image: '/images/bells-science-lab.jpg',
    fallbackImage: '/images/students-lab.jpg',
    tag: 'Laboratories',
  },
  {
    title: 'Engineering Workshops & Studios',
    description:
      'Hands-on fabrication, electronics, and design spaces supporting our engineering and built-environment programmes and SIWES industrial training.',
    image: '/images/engineering-workshop.webp',
    fallbackImage: '/images/engineering-students.webp',
    tag: 'Workshops',
  },
  {
    title: 'BUFF International Conference Centre',
    description:
      'A dedicated conference venue hosting college lectures, inaugural lectures, workshops, and national academic gatherings.',
    image: '/images/conference-centre.webp',
    fallbackImage: '/images/lecture-speaker.webp',
    tag: 'Events',
  },
  {
    title: 'On-Campus Halls of Residence',
    description:
      'Secure, well-managed hostels within the Ota campus, giving students a focused living and learning community close to lectures and laboratories.',
    image: '/images/campus-residence.webp',
    fallbackImage: '/images/campus-aerial.jpeg',
    tag: 'Student Life',
  },
  {
    title: 'Sports & Recreation',
    description:
      'Green open spaces and sports facilities that keep the Bells community active through inter-college football, athletics, and recreation.',
    image: '/images/football-team.jpg',
    fallbackImage: '/images/students-collaboration.jpg',
    tag: 'Sports',
  },
];

export const GALLERY_ITEMS = [
  {
    src: '/images/bells-main-gate.png',
    title: 'Main Entrance Gate, Ota Campus',
    category: 'Campus',
    caption: 'The iconic twin-arch entrance welcoming students, scholars, and visitors to Km 8, Idiroko Road, Ota.',
  },
  {
    src: '/images/campus-aerial.jpeg',
    title: 'Aerial View of the Campus',
    category: 'Campus',
    caption: 'A bird’s-eye view of the green, low-rise campus that Bells University calls home in Ogun State.',
  },
  {
    src: '/images/bells-convocation.png',
    title: 'Convocation Ceremony',
    category: 'Ceremony',
    caption: 'Bells University graduates in signature gold and brown academic regalia celebrating their achievements.',
  },
  {
    src: '/images/engineering-students.webp',
    title: 'Engineering Students in Coveralls',
    category: 'Academics',
    caption: 'Engineering students dressed for practical workshop training on campus.',
  },
  {
    src: '/images/architecture-model.jpg',
    title: 'Architecture Studio Work',
    category: 'Academics',
    caption: 'A detailed architectural scale model showcasing the design studio culture of the College of Environmental Sciences.',
  },
  {
    src: '/images/science-students.jpg',
    title: 'Laboratory Practical Session',
    category: 'Research',
    caption: 'Science students working with analytical equipment inside a teaching laboratory.',
  },
  {
    src: '/images/food-technology.webp',
    title: 'Food Science & Technology Showcase',
    category: 'Research',
    caption: 'Food Science and Technology students presenting developed food products at a campus exhibition.',
  },
  {
    src: '/images/football-team.jpg',
    title: 'Bells University Football Team',
    category: 'Sports',
    caption: 'The university football team representing BellsTech in inter-institutional competitions.',
  },
  {
    src: '/images/campus-residence.webp',
    title: 'Halls of Residence',
    category: 'Student Life',
    caption: 'On-campus residential blocks set among mature trees on the Ota campus.',
  },
  {
    src: '/images/conference-centre.webp',
    title: 'BUFF International Conference Centre',
    category: 'Campus',
    caption: 'The university conference centre, host to lectures, workshops, and academic ceremonies.',
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Choose your programme',
    text: 'Browse our colleges and degree programmes, then confirm the entry requirements (UTME, Direct Entry, or Transfer) for your chosen course.',
  },
  {
    step: '02',
    title: 'Begin on the official portal',
    text: 'Complete the UTME / Direct Entry or Transfer application form through the Bells University official admissions portal.',
  },
  {
    step: '03',
    title: 'Upload results & documents',
    text: 'Provide your O’Level result(s), UTME score where applicable, and other supporting credentials for screening.',
  },
  {
    step: '04',
    title: 'Accept admission & register',
    text: 'Successful candidates receive admission information, pay the required fees through the university payment portal, and complete registration.',
  },
];

export const ENTRY_ROUTES = [
  {
    title: 'UTME Entry',
    badge: '100 Level',
    points: [
      'Five O’Level credit passes, including English Language and Mathematics, in not more than two sittings.',
      'Sit the Unified Tertiary Matriculation Examination (UTME) and meet the university’s approved cut-off mark.',
      'Bells University must be selected as institution of choice and the relevant subjects sat in JAMB.',
    ],
  },
  {
    title: 'Direct Entry',
    badge: '200 Level',
    points: [
      'A-Level, JUPEB, or equivalent advanced-level passes in relevant subjects.',
      'OND / HND holders with at least Upper Credit in a closely related discipline may be considered.',
      'A good first degree or equivalent for advanced standing, subject to departmental approval.',
    ],
  },
  {
    title: 'Transfer Students',
    badge: 'On merit',
    points: [
      'Applicants must be in good academic standing at a recognised university.',
      'Transcripts and course descriptions are assessed for transferable credits.',
      'Transfer is subject to available space and approval by the relevant college.',
    ],
  },
];

export const RESEARCH_CENTRES = [
  {
    name: 'Centre for Climate Change',
    focus: 'Climate adaptation, environmental monitoring, and community resilience research.',
    icon: 'climate',
  },
  {
    name: 'Artificial Intelligence Unit',
    focus: 'Applied AI, data analytics, and intelligent systems for teaching, research, and industry.',
    icon: 'ai',
  },
  {
    name: 'Centre for Agricultural Technology & Entrepreneurial Studies (CATES)',
    focus: 'Modern agronomy, agribusiness incubation, and farmer training partnerships.',
    icon: 'leaf',
  },
  {
    name: 'Centre for Advancement, Linkages & Partnerships',
    focus: 'Industry collaboration, grant development, and international academic partnerships.',
    icon: 'link',
  },
  {
    name: 'ICT Resource Centre',
    focus: 'Digital infrastructure, e-learning platforms, and campus-wide technology services.',
    icon: 'cpu',
  },
  {
    name: 'Academic Planning Unit',
    focus: 'Curriculum quality assurance, accreditation support, and academic data management.',
    icon: 'clipboard',
  },
];

export const RESEARCH_JOURNALS = [
  {
    title: 'Bells University Journal of Applied Sciences and Environment (BUJASE)',
    description: 'Peer-reviewed research across applied sciences, engineering, and environmental studies.',
  },
  {
    title: 'Bells University of Technology Journal of Management Sciences (BUTJMS)',
    description: 'Scholarship in management, finance, economics, entrepreneurship, and public policy.',
  },
  {
    title: 'The Nigerian Journal of Applied Science and Innovative Technology (NiJASIT)',
    description: 'Applied science and innovation research with relevance to Nigerian industry and society.',
  },
  {
    title: 'Bells Journal of Built Environment',
    description: 'Architecture, urban planning, construction, and sustainable built-environment research.',
  },
];

export const STUDENT_LIFE_PILLARS = [
  {
    title: 'Clubs & Societies',
    icon: 'users',
    text: 'Departmental associations, professional student chapters, debate, entrepreneurship, and cultural societies give every student a place to lead and belong.',
  },
  {
    title: 'Sports & Athletics',
    icon: 'trophy',
    text: 'Inter-college and inter-university competition in football, athletics, and indoor sports keeps the campus active and builds lasting team spirit.',
  },
  {
    title: 'Faith & Community',
    icon: 'heart',
    text: 'The university chaplaincy and multifaith community offer worship, counselling, and pastoral care within a respectful, values-driven campus culture.',
  },
  {
    title: 'Leadership & Service',
    icon: 'compass',
    text: 'Student representative councils, community service, and volunteer initiatives nurture responsible citizenship and practical leadership.',
  },
];

export const CONTACT_OFFICES = [
  {
    name: 'The Registrar',
    role: 'Admissions & general enquiries',
    phone: '+234 813 932 7665',
    email: 'info@bellsuniversity.edu.ng',
    hours: 'Mon – Fri, 8:00 AM – 5:00 PM WAT',
  },
  {
    name: 'Admissions Office',
    role: 'UTME, Direct Entry, transfer & foundation enquiries',
    phone: '+234 813 932 7665',
    email: 'info@bellsuniversity.edu.ng',
    hours: 'Mon – Fri, 8:00 AM – 4:00 PM WAT',
  },
  {
    name: 'College of Postgraduate Studies',
    role: 'PGD, Master’s, M.Phil. & Ph.D. enquiries',
    phone: '+234 813 932 7665',
    email: 'info@bellsuniversity.edu.ng',
    hours: 'Mon – Fri, 8:00 AM – 4:00 PM WAT',
  },
];
