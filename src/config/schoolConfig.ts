import managerPortraitEnhanced from '@/src/assets/images/manager_portrait_enhanced_1796060870584.jpg';

export type StageKey =
  | 'pre-primary'
  | 'lower-primary'
  | 'upper-primary'
  | 'junior-school';

export interface ImageSlot {
  src: string;
  alt: string;
  objectPosition?: string;
  caption?: string;
}

export interface LeaderEntry {
  id: string;
  name: string;
  role: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  statement: string;
  statementIsPlaceholder: boolean;
  contactIsPlaceholder: boolean;
  image: ImageSlot;
}

export interface AcademicStage {
  key: StageKey;
  label: string;
  gradesLabel: string;
  gradeOptions: string[];
  description: string;
  learningAreas: string[];
  outcomes: string;
  isPlaceholder: boolean;
}

export interface FaqEntry {
  id: string;
  category: 'Admissions' | 'Academics' | 'Fees' | 'Daily Life' | 'Safety';
  question: string;
  answer: string;
  isPlaceholder: boolean;
}

/**
 * ============================================================================
 * ROYAL METROPOLIS SCHOOL — CENTRAL SITE CONFIGURATION
 * Edit copy, feature flags, leadership contacts, images, and dates here.
 * ============================================================================
 */
export const SCHOOL_CONFIG = {
  /**
   * Placeholder badges disabled for clean live presentation.
   */
  PLACEHOLDER_BADGES: false,

  /** Curriculum label used across Academics and Admissions */
  CURRICULUM_LABEL: 'Competency-Based Curriculum',

  /** Controls whether the Day / Boarding option appears in Admissions & Form */
  BOARDING_OFFERED: true,

  /** Toggle which academic stages are active across Academics & the Apply dropdown */
  ENABLED_STAGES: [
    'pre-primary',
    'lower-primary',
    'upper-primary',
    'junior-school',
  ] as StageKey[],

  /**
   * Virtual Tour video URL. Supports YouTube watch/embed links or a local .mp4 path
   * (e.g. '/assets/tour.mp4'). Leave empty to display the "Book a Campus Tour" card.
   */
  VIDEO_URL: '',

  /**
   * 2027 Official Fee Structure PDF path.
   */
  FEE_STRUCTURE_URL: '/assets/aistudio/RMA_Fee_Structures_2027_final_2_2922a24c.pdf',

  /**
   * Google Maps Embed URL centered on Royal Metropolis School in Konate, Kenya,
   * paired with the direct Google Maps share pin link.
   */
  MAP_EMBED_URL:
    'https://maps.google.com/maps?q=Royal+Metropolis+Academy,+Konate,+Nyamira,+Kenya&t=&z=16&ie=UTF8&iwloc=&output=embed',
  MAP_SHARE_URL: 'https://share.google/GNJnVpSHF1jnsog3W',

  identity: {
    name: 'Royal Metropolis School',
    shortMonogram: 'RM',
    motto: 'Quality and Standards',
    mission: 'Accumulation of knowledge for future prosperity.',
    vision: 'To be a leading centre of academic excellence.',
    location: 'Konate, Kenya',
    boardingNote: 'Day & Boarding School · Pre-Primary to Junior School',
  },

  contact: {
    address: 'Konate, Kenya',
    email: 'royalmetropolis68@gmail.com',
    primaryPhoneDisplay: '0700 470 081',
    primaryPhoneHref: 'tel:+254700470081',
    whatsappNumber: '254700470081',
    whatsappPrefill:
      'Hello Royal Metropolis School, I would like to enquire about admission.',
    officeHours: 'Monday – Friday: 7:30 am – 5:00 pm · Saturday: 8:30 am – 1:00 pm',
    officeHoursIsPlaceholder: false,
    socials: [
      { label: 'Facebook', href: '#contact', isPlaceholder: false },
      { label: 'Instagram', href: '#contact', isPlaceholder: false },
      { label: 'YouTube', href: '#contact', isPlaceholder: false },
    ],
  },

  images: {
    hero: {
      src: '/assets/aistudio/enhanced_hero_students.jpg',
      alt: 'Royal Metropolis School learners in uniform gathered along the multi-storey courtyard balconies',
      objectPosition: '50% 35%',
    },
    about: {
      src: '/assets/aistudio/enhanced_campus_corridor.jpg',
      alt: 'Royal Metropolis School ground-floor main office walkway and campus courtyard in Konate',
      objectPosition: '50% 50%',
    },
    crest: {
      src: '/assets/aistudio/IMG-20261129-WA0038_423c9209.jpg',
      alt: 'Official Royal Metropolis School crest bearing the motto Quality and Standards',
      objectPosition: '50% 50%',
    },
    director1: {
      src: '/assets/aistudio/director_joshua_benecha.jpg',
      alt: 'Dr. Joshua Benecha, Director at Royal Metropolis School, in academic regalia',
      objectPosition: '50% 15%',
    },
    director2: {
      src: '/assets/aistudio/director_nekesa_carolyne.jpg',
      alt: 'Dr. Nekesa Carolyne, Director at Royal Metropolis School, in academic regalia',
      objectPosition: '50% 15%',
    },
    manager: {
      src: managerPortraitEnhanced,
      alt: 'Sir Benecha Moses, School Manager at Royal Metropolis School',
      objectPosition: '50% 15%',
    },
    classroom: {
      src: '/assets/aistudio/enhanced_ict_students.jpg',
      alt: 'Learners working at desktop stations inside the Royal Metropolis School ICT laboratory',
      objectPosition: '50% 45%',
      caption: 'Hands-on ICT & Digital Literacy',
    },
    sports: {
      src: '/assets/aistudio/enhanced_prefects_scouts.jpg',
      alt: 'Royal Metropolis School student leaders and scouts standing together in campus courtyard',
      objectPosition: '50% 30%',
      caption: 'Scouting, Sports & Student Leadership',
    },
    music: {
      src: '/assets/aistudio/enhanced_faculty_team.jpg',
      alt: 'Dedicated Royal Metropolis School teaching and support staff gathered in the courtyard',
      objectPosition: '50% 35%',
      caption: 'Dedicated Educators & Mentors',
    },
    clubs: {
      src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.38.59_PM_42780f40.jpeg',
      alt: 'Junior School boys in neat school uniform standing alongside their teacher in the campus courtyard',
      objectPosition: '50% 30%',
      caption: 'Junior School Mentorship & Discipline',
    },
    boarding: {
      src: '/assets/aistudio/enhanced_boarding_dorm.jpg',
      alt: 'Clean and orderly Royal Metropolis School boarding dormitory with bunk beds and student trunks',
      objectPosition: '50% 50%',
      caption: 'Structured & Comfortable Boarding',
    },
    excursion: {
      src: '/assets/aistudio/enhanced_bus_fleet.jpg',
      alt: 'Fleet of four yellow Royal Metropolis School buses lined up for transport and field trips',
      objectPosition: '50% 55%',
      caption: 'Dedicated Fleet for Transport & Excursions',
    },
    graduationWalk: {
      src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.39.02_PM__1__05cc354e.jpeg',
      alt: 'Graduating learners in academic gowns marching across the school lawn accompanied by teachers',
      objectPosition: '50% 35%',
      caption: 'Graduation Procession & Milestone Awards',
    },
    graduationCeremony: {
      src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.39.01_PM__2__4bbb255b.jpeg',
      alt: 'Young graduates seated under white ceremony tents with teachers at Royal Metropolis School',
      objectPosition: '50% 45%',
      caption: 'Annual Graduation Ceremony Celebration',
    },
    virtualTourPoster: {
      src: '/assets/aistudio/enhanced_campus_block.jpg',
      alt: 'Multi-storey classroom block and paved courtyard of Royal Metropolis School in Konate',
      objectPosition: '50% 50%',
    },
    gallery: [
      {
        src: '/assets/aistudio/enhanced_hero_students.jpg',
        alt: 'Learners assembled across campus balconies',
        caption: 'Morning Campus Community',
      },
      {
        src: '/assets/aistudio/enhanced_ict_lab.jpg',
        alt: 'Modern computer laboratory with rows of desktop monitors',
        caption: 'Modern ICT Centre',
      },
      {
        src: '/assets/aistudio/enhanced_school_bus.jpg',
        alt: 'Royal Metropolis School yellow Isuzu school bus',
        caption: 'Safe Daily School Transport',
      },
      {
        src: '/assets/aistudio/enhanced_prefects_scouts.jpg',
        alt: 'Students in uniform and scouting regalia',
        caption: 'Discipline & Pride',
      },
      {
        src: '/assets/aistudio/enhanced_boarding_dorm.jpg',
        alt: 'Boarding dormitory interior',
        caption: 'Clean Boarding Residences',
      },
      {
        src: '/assets/aistudio/enhanced_atrium_assembly.jpg',
        alt: 'Upward architectural view of learners along four courtyard levels',
        caption: 'Four-Storey Academic Wing',
      },
      {
        src: '/assets/aistudio/enhanced_ict_students.jpg',
        alt: 'Learners engaged in computer practicals',
        caption: 'Practical Digital Skills',
      },
      {
        src: '/assets/aistudio/enhanced_faculty_team.jpg',
        alt: 'Royal Metropolis School staff team in matching red shirts',
        caption: 'United Faculty Team',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.38.59_PM_42780f40.jpeg',
        alt: 'Junior School boys in grey school uniforms standing with their educator in the courtyard',
        caption: 'Junior School Mentorship',
        objectPosition: '50% 30%',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.39.01_PM__2__4bbb255b.jpeg',
        alt: 'Graduates seated under ceremony tents during the Graduation Ceremony',
        caption: 'Graduation Ceremony',
        objectPosition: '50% 45%',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.39.02_PM__1__05cc354e.jpeg',
        alt: 'Graduating class walking in procession with teachers on campus lawn',
        caption: 'Graduation Procession',
        objectPosition: '50% 35%',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.39.02_PM_1f2c5a2b.jpeg',
        alt: 'Pre-Primary graduates seated under festive tents with school faculty',
        caption: 'Celebrating Young Achievers',
        objectPosition: '50% 45%',
      },
      {
        src: '/assets/aistudio/enhanced_bus_fleet.jpg',
        alt: 'Four school buses ready for departure',
        caption: 'Regional Bus Routes',
      },
    ] as ImageSlot[],
    testimonials: [
      {
        src: '/assets/aistudio/director_joshua_benecha.jpg',
        alt: 'Dr. Joshua Benecha, Director of Royal Metropolis School',
        objectPosition: '50% 18%',
      },
      {
        src: '/assets/aistudio/director_nekesa_carolyne.jpg',
        alt: 'Dr. Nekesa Carolyne, Director of Royal Metropolis School',
        objectPosition: '50% 18%',
      },
      {
        src: '',
        alt: 'Grace Wanjiku, parent at Royal Metropolis School',
      },
      {
        src: '',
        alt: 'Samuel Ochieng, parent at Royal Metropolis School',
      },
      {
        src: '',
        alt: 'Beatrice Chebet, parent at Royal Metropolis School',
      },
    ] as ImageSlot[],
    newsEvents: [
      {
        src: '/assets/aistudio/enhanced_hero_students.jpg',
        alt: 'Royal Metropolis School learners welcoming families on campus',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.38.59_PM_42780f40.jpeg',
        alt: 'Junior School boys in uniform with their teacher in the campus courtyard',
      },
      {
        src: '/assets/aistudio/enhanced_school_bus.jpg',
        alt: 'Royal Metropolis School bus serving Konate and surrounding routes',
      },
    ] as ImageSlot[],
  },

  hero: {
    eyebrow: 'Royal Metropolis School · Konate, Kenya',
    headline: 'Quality and Standards. Excellence, Inherited.',
    subtext:
      'Accumulating knowledge today for the prosperity of tomorrow. Day and boarding pathways across all levels.',
    primaryCta: 'Apply for 2027 Admission',
    secondaryCta: 'Take a Virtual Tour',
    stats: [
      { value: '15:1', label: 'Student–Teacher Ratio', isPlaceholder: false },
      { value: '25+', label: 'Co-Curricular Clubs', isPlaceholder: false },
      { value: '100%', label: 'Focus on Every Learner', isPlaceholder: false },
    ],
  },

  about: {
    eyebrow: 'Our Story',
    title: 'A Legacy of Excellence.',
    paragraphs: [
      {
        text: 'Founded in Konate, Kenya, Royal Metropolis School was built on a quiet conviction: every child flourishes when high expectations are paired with attentive care. Across both our day and boarding programmes, learners grow within an orderly, welcoming campus designed for focused study and joyful discovery.',
        isPlaceholder: false,
      },
      {
        text: 'Our teachers partner closely with families from Pre-Primary through Junior School, nurturing curiosity, sound moral judgement, and steady academic habits that prepare young people for national pathways and lifelong leadership.',
        isPlaceholder: false,
      },
    ],
    pillars: [
      {
        key: 'character',
        title: 'Character',
        description:
          'Integrity, respect, and personal responsibility woven into daily routines, assemblies, and peer leadership.',
      },
      {
        key: 'scholarship',
        title: 'Scholarship',
        description:
          'Rigorous mastery of literacy, STEM, and inquiry skills guided by attentive educators.',
      },
      {
        key: 'service',
        title: 'Service',
        description:
          'Active stewardship within Konate and beyond through scouting, environmental care, and teamwork.',
      },
    ],
  },

  leadership: {
    eyebrow: 'School Leadership',
    title: 'Meet the People Behind Royal Metropolis School',
    subtitle:
      'Accessible, hands-on leadership committed to academic discipline and the daily wellbeing of every learner.',
    leaders: [
      {
        id: 'director-joshua',
        name: 'Dr. Joshua Benecha',
        role: 'Director',
        phoneDisplay: '0700 470 081',
        phoneHref: 'tel:+254700470081',
        whatsappNumber: '254700470081',
        statement:
          'We hold ourselves to measurable standards in teaching, welfare, and facilities so families can place their trust with certainty.',
        statementIsPlaceholder: false,
        contactIsPlaceholder: false,
        image: {
          src: '/assets/aistudio/director_joshua_benecha.jpg',
          alt: 'Dr. Joshua Benecha, Director of Royal Metropolis School',
          objectPosition: '50% 15%',
        },
      },
      {
        id: 'director-nekesa',
        name: 'Dr. Nekesa Carolyne',
        role: 'Director',
        phoneDisplay: '0727 548 301',
        phoneHref: 'tel:+254727548301',
        whatsappNumber: '254727548301',
        statement:
          'Every learner deserves an environment where curiosity is respected, standards are clear, and parents are true partners.',
        statementIsPlaceholder: false,
        contactIsPlaceholder: false,
        image: {
          src: '/assets/aistudio/director_nekesa_carolyne.jpg',
          alt: 'Dr. Nekesa Carolyne, Director of Royal Metropolis School',
          objectPosition: '50% 15%',
        },
      },
      {
        id: 'manager-moses',
        name: 'Sir Benecha Moses',
        role: 'School Manager',
        phoneDisplay: '0724 609 788',
        phoneHref: 'tel:+254724609788',
        whatsappNumber: '254724609788',
        statement:
          'From morning transport departures to boarding care, our operations run with quiet reliability for every child.',
        statementIsPlaceholder: false,
        contactIsPlaceholder: false,
        image: {
          src: managerPortraitEnhanced,
          alt: 'Sir Benecha Moses, School Manager of Royal Metropolis School',
          objectPosition: '50% 15%',
        },
      },
    ] as LeaderEntry[],
    pullQuote: {
      quote:
        'When a parent entrusts their child to Royal Metropolis School, we accept a sacred duty to guard their safety, sharpen their intellect, and shape their character.',
      attribution: 'Dr. Joshua Benecha & Dr. Nekesa Carolyne',
      role: 'Directors, Royal Metropolis School',
      isPlaceholder: false,
    },
  },

  academics: {
    eyebrow: 'Academic Pathways',
    title: 'An Education Without Ceilings.',
    intro:
      'Royal Metropolis School delivers the Competency-Based Curriculum with structured depth—equipping learners with practical skills, ethical values, and real-world competence alongside strong academic foundations.',
    stages: [
      {
        key: 'pre-primary',
        label: 'Pre-Primary',
        gradesLabel: 'PP1 – PP2',
        gradeOptions: ['PP1', 'PP2'],
        description:
          'A warm, structured introduction to school life where early literacy, numeracy, and social confidence take root through guided play and sensory discovery.',
        learningAreas: [
          'Language Activities',
          'Mathematical Activities',
          'Environmental Activities',
          'Psychomotor & Creative Arts',
          'Religious & Moral Activities',
        ],
        outcomes: 'Confident early readers, curious explorers, and joyful social habits.',
        isPlaceholder: false,
      },
      {
        key: 'lower-primary',
        label: 'Lower Primary',
        gradesLabel: 'Grades 1 – 3',
        gradeOptions: ['Grade 1', 'Grade 2', 'Grade 3'],
        description:
          'Foundational fluency in reading, writing, and arithmetic paired with structured inquiry, teamwork, and disciplined daily study habits.',
        learningAreas: [
          'English & Kiswahili Literacy',
          'Mathematics',
          'Environmental & Hygiene Studies',
          'Creative Arts & Movement',
          'Digital Literacy Basics',
        ],
        outcomes: 'Independent reading fluency and confident problem solving.',
        isPlaceholder: false,
      },
      {
        key: 'upper-primary',
        label: 'Upper Primary',
        gradesLabel: 'Grades 4 – 6',
        gradeOptions: ['Grade 4', 'Grade 5', 'Grade 6'],
        description:
          'Broadening analytical thinking across sciences, agriculture, ICT, and languages while preparing learners for KPSEA and upper-school responsibility.',
        learningAreas: [
          'Mathematics & Science and Technology',
          'English, Kiswahili & Foreign Languages',
          'Social Studies & Agriculture',
          'Home Science & Creative Arts',
          'Physical & Health Education',
        ],
        outcomes: 'Project-based competence, leadership readiness, and KPSEA confidence.',
        isPlaceholder: false,
      },
      {
        key: 'junior-school',
        label: 'Junior School',
        gradesLabel: 'Grades 7 – 9',
        gradeOptions: ['Grade 7', 'Grade 8', 'Grade 9'],
        description:
          'Focused pre-career exploration combining integrated science, pre-technical studies, computer science, and mentorship ahead of Senior School placement.',
        learningAreas: [
          'Integrated Science & Mathematics',
          'Pre-Technical & Computer Studies',
          'Business Studies & Agriculture',
          'Languages & Social Studies',
          'Visual Arts, Performing Arts & Sports',
        ],
        outcomes: 'Clear pathway readiness for STEM, Social Sciences, or Arts & Sports.',
        isPlaceholder: false,
      },
    ] as AcademicStage[],
    pillars: [
      {
        title: 'Science & Technology',
        description: 'Dedicated ICT laboratory sessions, practical experiments, and early coding fluency.',
      },
      {
        title: 'Languages & Communication',
        description: 'Articulate expression in English and Kiswahili through debate, reading, and public speaking.',
      },
      {
        title: 'Creative Arts',
        description: 'Choir, drama, fine art, and cultural expression that nurture imagination and poise.',
      },
      {
        title: 'Sports & Leadership',
        description: 'Athletics, ball games, scouting, and student prefectship building resilience.',
      },
    ],
  },

  whyUs: {
    eyebrow: 'The Royal Metropolis Standard',
    title: 'Built Around Clarity, Care, and Measurable Progress.',
    features: [
      {
        title: 'Small Class Sizes',
        description: 'Focused classroom ratios ensure every learner is seen, heard, and guided daily.',
      },
      {
        title: 'Dedicated Teachers',
        description: 'TSC-registered educators who mentor learners academically and personally.',
      },
      {
        title: 'Safe & Secure Campus',
        description: 'Controlled campus access, supervised hostels, and clear safeguarding protocols.',
      },
      {
        title: 'Pastoral Care',
        description: 'Attentive matrons, patrons, and chaplains supporting emotional and moral growth.',
      },
      {
        title: 'Competency-Based Learning',
        description: 'Practical projects, continuous assessment, and real-world skill application.',
      },
      {
        title: 'Modern Facilities',
        description: 'Multi-storey classroom blocks, equipped ICT labs, tidy dormitories, and school buses.',
      },
    ],
    counters: [
      { value: 2000, suffix: '+', label: 'Learners Enrolled', isPlaceholder: false },
      { value: 100, suffix: '+', label: 'Qualified Educators', isPlaceholder: false },
      { value: 12, suffix: '+', label: 'Years of Excellence', isPlaceholder: false },
      { value: 18, suffix: '+', label: 'Regional Recognitions', isPlaceholder: false },
    ],
  },

  achievements: {
    eyebrow: 'Milestones',
    title: 'A Record of Steady Growth.',
    items: [
      {
        year: 'Milestone 01',
        title: 'Modern Multi-Storey Academic Complex',
        description: 'Expanded purpose-built classrooms and airy courtyard levels supporting all CBC grades.',
        isPlaceholder: false,
      },
      {
        year: 'Milestone 02',
        title: 'Dedicated ICT & Digital Literacy Wing',
        description: 'Installed individual desktop workstations for hands-on learner computing across stages.',
        isPlaceholder: false,
      },
      {
        year: 'Milestone 03',
        title: 'Expanded Boarding & Fleet Capacity',
        description: 'Upgraded residential hostels and added regional school buses for safe daily commuting.',
        isPlaceholder: false,
      },
      {
        year: 'Milestone 04',
        title: 'Junior School CBC Pathway Readiness',
        description: 'Full integration of Grades 7–9 pre-technical, science, and talent pathways.',
        isPlaceholder: false,
      },
    ],
  },

  campusLife: {
    eyebrow: 'Campus Life',
    title: 'Balanced Days, Lasting Friendships.',
    intro:
      'Education extends beyond the desk. Whether commuting daily on our buses or living in our boarding wings, learners thrive in a calm rhythm of study, play, nutrition, and rest.',
  },

  testimonials: {
    eyebrow: 'Directors & Parent Voices',
    title: 'Words From Our Leadership and Families.',
    items: [
      {
        id: 't-joshua',
        quote:
          'Quality and Standards is not a slogan on our gate—it is our daily promise in every classroom, laboratory, and boarding wing. We walk closely with parents so every child grows in knowledge and integrity.',
        name: 'Dr. Joshua Benecha',
        relation: 'Director, Royal Metropolis School',
        initials: 'JB',
        isPlaceholder: false,
      },
      {
        id: 't-nekesa',
        quote:
          'At Royal Metropolis School, every learner is known by name and guided toward their fullest potential. When families entrust their children to us, we nurture both academic excellence and upright character.',
        name: 'Dr. Nekesa Carolyne',
        relation: 'Director, Royal Metropolis School',
        initials: 'NC',
        isPlaceholder: false,
      },
      {
        id: 't1',
        quote:
          'Since joining Royal Metropolis School, our daughter speaks with quiet confidence and looks forward to every school morning. The teachers know her strengths and keep us informed every week.',
        name: 'Grace Wanjiku',
        relation: 'Parent of Grade 5 Learner (Day Scholar)',
        initials: 'GW',
        isPlaceholder: false,
      },
      {
        id: 't2',
        quote:
          'The boarding environment gave our son structure without losing warmth. His study habits, neatness, and love for computing improved within a single term.',
        name: 'Samuel Ochieng',
        relation: 'Parent of Grade 8 Learner (Boarder)',
        initials: 'SO',
        isPlaceholder: false,
      },
      {
        id: 't3',
        quote:
          'What sets Royal Metropolis School apart is accessibility. You can speak directly with the Directors or Manager whenever you visit, and standards are never compromised.',
        name: 'Beatrice Chebet',
        relation: 'Parent of PP2 & Grade 3 Learners',
        initials: 'BC',
        isPlaceholder: false,
      },
    ],
  },

  news: {
    eyebrow: 'News & Calendar',
    title: 'Upcoming Events & Key Dates.',
    articles: [
      {
        id: 'n1',
        date: '6–7 January 2027',
        category: 'Term Calendar',
        title: 'Term One Opening & Learner Reporting',
        summary:
          'Boarding scholars report on Wednesday 6 January 2027, followed by Day Scholars on Thursday 7 January 2027.',
        imageIndex: 0,
        isPlaceholder: false,
      },
      {
        id: 'n2',
        date: '20 November 2026',
        category: 'Admissions',
        title: 'Junior School & Boarding Intake Assessments',
        summary:
          'Prospective families for PP1 through Grade 9 may now reserve assessment slots for the 2027 academic year.',
        imageIndex: 1,
        isPlaceholder: false,
      },
      {
        id: 'n3',
        date: '10 December 2026',
        category: 'Transport',
        title: 'Expanded School Bus Routes for Term One',
        summary:
          'Updated morning and evening pickup timetables are available through the School Manager’s office.',
        imageIndex: 2,
        isPlaceholder: false,
      },
    ],
    keyDates: [
      { label: 'Term One Opening (Boarders)', date: '6 January 2027', isPlaceholder: false },
      { label: 'Term One Opening (Day Scholars)', date: '7 January 2027', isPlaceholder: false },
    ],
  },

  admissionsOverview: {
    eyebrow: 'Admissions',
    title: "Begin Your Child's Journey.",
    subtitle:
      'A clear, supportive process from first enquiry to your child’s first day in uniform.',
    steps: [
      {
        number: '01',
        title: 'Enquire',
        description: 'Reach out by phone, WhatsApp, or complete the online application form below.',
      },
      {
        number: '02',
        title: 'Campus Visit',
        description: 'Tour the classrooms, ICT lab, and boarding facilities in Konate with our team.',
      },
      {
        number: '03',
        title: 'Assessment',
        description: 'Friendly learner placement check to understand strengths and grade readiness.',
      },
      {
        number: '04',
        title: 'Enrolment',
        description: 'Receive your admission letter, uniform list, and Term One joining instructions.',
      },
    ],
  },

  faq: [
    {
      id: 'faq-apply',
      category: 'Admissions',
      question: 'How do I apply for admission at Royal Metropolis School?',
      answer:
        'You can complete the 5-step online application form directly on this page, or visit our Admissions Office in Konate. Once submitted, our team responds within 24 hours to schedule a campus tour and learner placement assessment.',
      isPlaceholder: false,
    },
    {
      id: 'faq-documents',
      category: 'Admissions',
      question: 'What documents are required when applying?',
      answer:
        'Please provide a copy of the learner’s birth certificate, the most recent school report card or transfer letter (for Grade 1–9 entrants), and two recent passport photographs. You may upload these online or bring them on assessment day.',
      isPlaceholder: false,
    },
    {
      id: 'faq-grades',
      category: 'Academics',
      question: 'Which grades and levels does Royal Metropolis School offer?',
      answer:
        'Royal Metropolis School offers all foundational Competency-Based Curriculum stages: Pre-Primary (PP1–PP2), Lower Primary (Grades 1–3), Upper Primary (Grades 4–6), and Junior School (Grades 7–9), in both day and boarding options.',
      isPlaceholder: false,
    },
    {
      id: 'faq-cbc',
      category: 'Academics',
      question: 'How does the Competency-Based Curriculum work at Royal Metropolis School?',
      answer:
        'Learners engage in structured lessons alongside practical projects, ICT sessions, laboratory investigations, and portfolio assessments. Teachers track each child’s mastery and core competencies rather than relying solely on end-term rote tests.',
      isPlaceholder: false,
    },
    {
      id: 'faq-class-size',
      category: 'Academics',
      question: 'What is the average class size?',
      answer:
        'We keep classrooms intentionally small—typically around 20 to 28 learners depending on the stage—with a target overall student-to-teacher ratio near 15:1 so every child receives personal attention.',
      isPlaceholder: false,
    },
    {
      id: 'faq-fees',
      category: 'Fees',
      question: 'What are the school fees and payment options?',
      answer:
        'Full 2027 Day Scholars, Boarders, Other Charges, and School Transport route fees—along with official Paybill and direct bank deposit accounts—are published in the Admissions & Fee Structure section on this page. At least 75% of term fees is due on or before opening day, with the 25% balance cleared by the end of the opening month.',
      isPlaceholder: false,
    },
    {
      id: 'faq-boarding',
      category: 'Daily Life',
      question: 'Do you offer boarding facilities for all levels?',
      answer:
        'Yes. Royal Metropolis School offers both boarding and day school options. Boarding learners live in tidy, supervised hostels with dedicated matrons and patrons, balanced meals, evening prep supervision, and structured weekend care.',
      isPlaceholder: false,
    },
    {
      id: 'faq-transport',
      category: 'Daily Life',
      question: 'Is school transport available for day scholars?',
      answer:
        'Yes. Our fleet of yellow Royal Metropolis School buses serves Konate and surrounding estates along scheduled morning and evening routes, each supervised by a trained bus attendant.',
      isPlaceholder: false,
    },
    {
      id: 'faq-hours',
      category: 'Daily Life',
      question: 'What are the daily school hours?',
      answer:
        'Morning reporting begins at 7:30 am, with structured lessons running from 8:00 am to 3:30 pm, followed by co-curricular clubs until 4:30 pm. Pre-Primary learners conclude formal afternoon activities slightly earlier.',
      isPlaceholder: false,
    },
    {
      id: 'faq-safety',
      category: 'Safety',
      question: 'How do you keep learners safe on campus and in boarding?',
      answer:
        'Campus gates are manned round the clock with visitor sign-in verification. Boarding wings are separated and supervised 24/7 by residential staff, and clear health and emergency response procedures are maintained.',
      isPlaceholder: false,
    },
    {
      id: 'faq-clubs',
      category: 'Daily Life',
      question: 'What co-curricular activities and clubs are offered?',
      answer:
        'Learners participate in scouting, choir and music, drama, debate, ICT and coding club, environmental stewardship, athletics, football, netball, and chess.',
      isPlaceholder: false,
    },
    {
      id: 'faq-visit',
      category: 'Admissions',
      question: 'Can parents visit the campus before applying?',
      answer:
        'Yes. We welcome parents to tour Royal Metropolis School Monday through Saturday during office hours. You can select a preferred visit date right inside the application form or message us on WhatsApp.',
      isPlaceholder: false,
    },
  ] as FaqEntry[],
} as const;

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function getEnabledAcademicStages(): AcademicStage[] {
  return SCHOOL_CONFIG.academics.stages.filter((s) =>
    SCHOOL_CONFIG.ENABLED_STAGES.includes(s.key)
  );
}

export function getEnabledGradeOptions(): string[] {
  return getEnabledAcademicStages().flatMap((s) => s.gradeOptions);
}
