import { EducationStage, EducationLevelOption, AcademicProfile } from '../types';

export const EDUCATION_STAGES: { id: EducationStage; label: string; name: string; icon: string; subtitle: string }[] = [
  {
    id: 'School',
    label: 'School',
    name: 'School',
    icon: 'GraduationCap',
    subtitle: '1st to 12th Standard (CBSE, ICSE, State Boards)'
  },
  {
    id: 'Diploma',
    label: 'Diploma / ITI / Vocational',
    name: 'Diploma / ITI / Vocational',
    icon: 'Wrench',
    subtitle: 'Polytechnic, ITI Trades & Skill-based Certifications'
  },
  {
    id: 'Undergraduate',
    label: 'Undergraduate / Bachelor’s',
    name: 'Undergraduate / Bachelor’s',
    icon: 'BookOpen',
    subtitle: 'B.Tech, B.Com, B.Sc, BBA, BCA, MBBS, LLB & more'
  },
  {
    id: 'Postgraduate',
    label: 'Postgraduate / Master’s',
    name: 'Postgraduate / Master’s',
    icon: 'Award',
    subtitle: 'MBA, M.Tech, M.Sc, M.Com, MCA, LLM & more'
  },
  {
    id: 'Research',
    label: 'Research / Doctorate',
    name: 'Research / Doctorate',
    icon: 'Microscope',
    subtitle: 'Ph.D., M.Phil., Postdoc & Fellowships'
  }
];

export const EDUCATION_COURSES: EducationLevelOption[] = [
  // -------------------------------------------------------------
  // SCHOOL - PRIMARY (1st to 5th)
  // -------------------------------------------------------------
  {
    id: 'class-1',
    name: '1st Standard',
    stage: 'School',
    subStage: 'Primary',
    availableBoards: ['CBSE', 'ICSE', 'State Board', 'International (IB/Cambridge)'],
    description: 'Foundational learning in English, Maths, EVS, and Creative Arts',
    iconName: 'Smile'
  },
  {
    id: 'class-2',
    name: '2nd Standard',
    stage: 'School',
    subStage: 'Primary',
    availableBoards: ['CBSE', 'ICSE', 'State Board', 'International (IB/Cambridge)'],
    description: 'Early mathematics, grammar, handwriting, and general awareness',
    iconName: 'Book'
  },
  {
    id: 'class-3',
    name: '3rd Standard',
    stage: 'School',
    subStage: 'Primary',
    availableBoards: ['CBSE', 'ICSE', 'State Board', 'International (IB/Cambridge)'],
    description: 'Elementary Science, Social Studies, Maths, and Language Skills',
    iconName: 'Compass'
  },
  {
    id: 'class-4',
    name: '4th Standard',
    stage: 'School',
    subStage: 'Primary',
    availableBoards: ['CBSE', 'ICSE', 'State Board', 'International (IB/Cambridge)'],
    description: 'Environmental Science, arithmetic calculations, and reading exercises',
    iconName: 'Shapes'
  },
  {
    id: 'class-5',
    name: '5th Standard',
    stage: 'School',
    subStage: 'Primary',
    availableBoards: ['CBSE', 'ICSE', 'State Board', 'International (IB/Cambridge)'],
    description: 'Primary graduation year: Science fundamentals, fractions, geography',
    iconName: 'Award'
  },

  // -------------------------------------------------------------
  // SCHOOL - SECONDARY (6th to 10th)
  // -------------------------------------------------------------
  {
    id: 'class-6',
    name: '6th Standard',
    stage: 'School',
    subStage: 'Secondary',
    availableBoards: ['CBSE', 'ICSE', 'State Board'],
    description: 'Introduction to General Science (Physics, Chem, Bio), Algebra & History',
    iconName: 'BookOpen'
  },
  {
    id: 'class-7',
    name: '7th Standard',
    stage: 'School',
    subStage: 'Secondary',
    availableBoards: ['CBSE', 'ICSE', 'State Board'],
    description: 'Advanced elementary math, science experiments, Civics & Geography',
    iconName: 'Sparkles'
  },
  {
    id: 'class-8',
    name: '8th Standard',
    stage: 'School',
    subStage: 'Secondary',
    availableBoards: ['CBSE', 'ICSE', 'State Board'],
    description: 'Pre-secondary preparation: Rational numbers, linear equations, science labs',
    iconName: 'Atom'
  },
  {
    id: 'class-9',
    name: '9th Standard',
    stage: 'School',
    subStage: 'Secondary',
    availableBoards: ['CBSE', 'ICSE', 'State Board'],
    description: 'Rigorous foundation for board examinations: Physics, Chemistry, Biology, Math',
    iconName: 'BrainCircuit'
  },
  {
    id: 'class-10',
    name: '10th Standard',
    stage: 'School',
    subStage: 'Secondary',
    availableBoards: ['CBSE', 'ICSE', 'State Board'],
    description: 'Board Exam Master Year: NCERT textbooks, sample papers, PYQs & lab manuals',
    iconName: 'GraduationCap'
  },

  // -------------------------------------------------------------
  // SCHOOL - HIGHER SECONDARY (11th & 12th)
  // -------------------------------------------------------------
  {
    id: 'class-11-sci',
    name: '11th Science',
    stage: 'School',
    subStage: 'Higher Secondary',
    availableBoards: ['CBSE', 'ICSE / ISC', 'State Board'],
    specializations: ['PCM (Physics, Chem, Math)', 'PCB (Physics, Chem, Biology)', 'PCMB (Integrated)'],
    description: 'Foundation for JEE / NEET / CUET with Physics, Chemistry, Biology/Maths',
    iconName: 'Atom'
  },
  {
    id: 'class-11-comm',
    name: '11th Commerce',
    stage: 'School',
    subStage: 'Higher Secondary',
    availableBoards: ['CBSE', 'ICSE / ISC', 'State Board'],
    specializations: ['Accountancy & Economics with Maths', 'Accountancy & Business Studies without Maths'],
    description: 'Accountancy, Business Studies, Microeconomics, Statistics & Applied Math',
    iconName: 'TrendingUp'
  },
  {
    id: 'class-11-arts',
    name: '11th Arts / Humanities',
    stage: 'School',
    subStage: 'Higher Secondary',
    availableBoards: ['CBSE', 'ICSE / ISC', 'State Board'],
    specializations: ['History, Political Science, Psychology', 'Sociology, Economics, Geography', 'Fine Arts & Literature'],
    description: 'World History, Political Theory, Psychology, Sociology & Human Geography',
    iconName: 'Palette'
  },
  {
    id: 'class-12-sci',
    name: '12th Science',
    stage: 'School',
    subStage: 'Higher Secondary',
    availableBoards: ['CBSE', 'ICSE / ISC', 'State Board'],
    specializations: ['PCM (Engineering Track)', 'PCB (Medical Track)', 'PCMB (Dual Focus)'],
    description: 'Senior Secondary Board year with extensive entrance exam prep (JEE/NEET)',
    iconName: 'Zap'
  },
  {
    id: 'class-12-comm',
    name: '12th Commerce',
    stage: 'School',
    subStage: 'Higher Secondary',
    availableBoards: ['CBSE', 'ICSE / ISC', 'State Board'],
    specializations: ['Accountancy, Macroeconomics, Business Studies', 'Financial Markets & Banking'],
    description: 'Company Accounts, Macroeconomics, Indian Economic Dev & Business Management',
    iconName: 'PieChart'
  },
  {
    id: 'class-12-arts',
    name: '12th Arts / Humanities',
    stage: 'School',
    subStage: 'Higher Secondary',
    availableBoards: ['CBSE', 'ICSE / ISC', 'State Board'],
    specializations: ['Modern History & Contemporary Politics', 'Psychology & Social Research', 'Economics & English Literature'],
    description: 'Board prep in History, International Politics, Applied Psychology & English',
    iconName: 'Globe'
  },

  // -------------------------------------------------------------
  // DIPLOMA / ITI / VOCATIONAL
  // -------------------------------------------------------------
  {
    id: 'diploma-polytechnic',
    name: 'Polytechnic Diploma',
    stage: 'Diploma',
    streams: [
      'Mechanical Engineering',
      'Civil Engineering',
      'Computer Science & IT',
      'Electrical Engineering',
      'Electronics & Telecommunication',
      'Chemical Engineering',
      'Automobile Engineering'
    ],
    years: ['1st Year (Sem 1 & 2)', '2nd Year (Sem 3 & 4)', '3rd Year (Sem 5 & 6)'],
    semesters: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'],
    description: 'Technical polytechnic engineering diploma curricula, lab manuals & drawing kits',
    iconName: 'Wrench'
  },
  {
    id: 'diploma-iti',
    name: 'ITI (Industrial Training Institute)',
    stage: 'Diploma',
    streams: [
      'Electrician Trade',
      'Fitter Trade',
      'Welder Trade',
      'Machinist Trade',
      'COPA (Computer Operator & Programming)',
      'Mechanic Motor Vehicle (MMV)'
    ],
    years: ['1st Year', '2nd Year'],
    description: 'Trade theory textbooks, workshop practical safety manuals & toolkits',
    iconName: 'Hammer'
  },
  {
    id: 'diploma-vocational',
    name: 'Vocational & Skill Certification',
    stage: 'Diploma',
    streams: [
      'Digital Marketing & SEO',
      'Graphic Design & UI/UX',
      'Web Development & Coding',
      'Accounting & Tally ERP',
      'Fashion & Textile Design',
      'Hospitality & Hotel Management'
    ],
    years: ['Foundation', 'Advanced Certification'],
    description: 'Hands-on practical guides, professional case studies and creative equipment',
    iconName: 'Cpu'
  },

  // -------------------------------------------------------------
  // UNDERGRADUATE / BACHELOR'S DEGREE
  // -------------------------------------------------------------
  {
    id: 'ug-btech',
    name: 'B.E. / B.Tech (Engineering)',
    stage: 'Undergraduate',
    streams: [
      'Computer Science & Engineering (CSE)',
      'Information Technology (IT)',
      'Artificial Intelligence & Data Science (AI/DS)',
      'Electronics & Communication (ECE)',
      'Electrical & Electronics (EEE)',
      'Mechanical Engineering (ME)',
      'Civil Engineering (CE)',
      'Chemical & Biotech Engineering',
      'Aerospace Engineering'
    ],
    years: ['1st Year (Freshman)', '2nd Year (Sophomore)', '3rd Year (Junior)', '4th Year (Senior)'],
    semesters: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8'],
    description: 'Standard university textbooks (Cormen, Galvin, fx-991EX, lab journals, university PYQs)',
    iconName: 'Cpu'
  },
  {
    id: 'ug-bcom',
    name: 'B.Com. (Bachelor of Commerce)',
    stage: 'Undergraduate',
    streams: [
      'General Commerce',
      'Accounting & Finance (BAF)',
      'Banking & Insurance (BBI)',
      'Financial Markets (BFM)',
      'Corporate Secretaryship'
    ],
    years: ['1st Year', '2nd Year', '3rd Year'],
    semesters: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'],
    description: 'Financial Accounting, Auditing, Corporate Law, Direct/Indirect Taxation',
    iconName: 'Briefcase'
  },
  {
    id: 'ug-bsc',
    name: 'B.Sc. (Bachelor of Science)',
    stage: 'Undergraduate',
    streams: [
      'Computer Science (B.Sc CS)',
      'Information Technology (B.Sc IT)',
      'Physics (Honours)',
      'Chemistry (Honours)',
      'Mathematics & Statistics',
      'Biotechnology & Microbiology',
      'Nursing & Health Sciences',
      'Agriculture & Forestry'
    ],
    years: ['1st Year', '2nd Year', '3rd Year'],
    semesters: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'],
    description: 'Higher science theory, analytical geometry, lab experiment handbooks & records',
    iconName: 'FlaskConical'
  },
  {
    id: 'ug-bba',
    name: 'BBA / BMS (Management)',
    stage: 'Undergraduate',
    streams: [
      'Marketing Management',
      'Financial Management',
      'Human Resource Management (HR)',
      'International Business',
      'Digital Business & Analytics'
    ],
    years: ['1st Year', '2nd Year', '3rd Year'],
    semesters: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'],
    description: 'Principles of Management, Marketing Strategies, Organizational Behavior, Case Studies',
    iconName: 'TrendingUp'
  },
  {
    id: 'ug-bca',
    name: 'BCA / BCS (Computer Applications)',
    stage: 'Undergraduate',
    streams: [
      'Full Stack Web & Mobile App Dev',
      'Data Analytics & Python',
      'Cloud Computing & Cyber Security',
      'Software Engineering & Database Systems'
    ],
    years: ['1st Year', '2nd Year', '3rd Year'],
    semesters: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'],
    description: 'C++, Java, DBMS, Operating Systems, Web Technologies, Project Guidelines',
    iconName: 'Terminal'
  },
  {
    id: 'ug-ba',
    name: 'B.A. (Bachelor of Arts)',
    stage: 'Undergraduate',
    streams: [
      'Economics (Honours)',
      'English Literature & Linguistics',
      'Psychology & Applied Behavioral Sciences',
      'Political Science & International Relations',
      'History & Archaeology',
      'Sociology & Anthropology',
      'Journalism & Mass Communication'
    ],
    years: ['1st Year', '2nd Year', '3rd Year'],
    semesters: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'],
    description: 'Classical & modern literary texts, macroeconomics treatises, research papers',
    iconName: 'Book'
  },
  {
    id: 'ug-mbbs',
    name: 'MBBS / Medical & Dental',
    stage: 'Undergraduate',
    streams: [
      'MBBS (Medicine & Surgery)',
      'BDS (Dental Surgery)',
      'BAMS (Ayurvedic Medicine)',
      'BHMS (Homeopathy)',
      'BPT (Physiotherapy)'
    ],
    years: ['1st Professional Year', '2nd Professional Year', '3rd Professional (Part 1)', 'Final Professional (Part 2)'],
    description: 'Anatomy, Physiology, Biochemistry, Pathology, Pharmacology, Medical Stethoscopes & Kits',
    iconName: 'HeartPulse'
  },
  {
    id: 'ug-bpharm',
    name: 'B.Pharm (Pharmacy)',
    stage: 'Undergraduate',
    streams: [
      'Pharmaceutics',
      'Pharmaceutical Chemistry',
      'Pharmacology & Toxicology',
      'Pharmacognosy'
    ],
    years: ['1st Year', '2nd Year', '3rd Year', '4th Year'],
    semesters: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7', 'Sem 8'],
    description: 'Medicinal chemistry reference books, drug formulation guides & lab journals',
    iconName: 'Pill'
  },
  {
    id: 'ug-law',
    name: 'LLB / Integrated Law (BA-LLB / BBA-LLB)',
    stage: 'Undergraduate',
    streams: [
      'Constitutional Law',
      'Corporate & Commercial Law',
      'Criminal Law & IPC',
      'Intellectual Property Rights (IPR)',
      'International Law'
    ],
    years: ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year'],
    semesters: ['Semester 1 to 10'],
    description: 'Bare acts, case law commentaries, legal drafts, moot court manuals',
    iconName: 'Scale'
  },
  {
    id: 'ug-barch',
    name: 'B.Arch (Architecture) & Design',
    stage: 'Undergraduate',
    streams: [
      'Architectural Design & Planning',
      'Interior Design & Space Planning',
      'Landscape Architecture',
      'Urban Planning & Heritage Conservation'
    ],
    years: ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year'],
    description: 'Drafting boards, T-squares, architectural markers, model building materials',
    iconName: 'PenTool'
  },

  // -------------------------------------------------------------
  // POSTGRADUATE / MASTER'S DEGREE
  // -------------------------------------------------------------
  {
    id: 'pg-mba',
    name: 'MBA / PGDM (Management)',
    stage: 'Postgraduate',
    streams: [
      'Finance & Investment Banking',
      'Marketing & Brand Strategy',
      'Human Resource Management (HR)',
      'Operations & Supply Chain Management',
      'Business Analytics & AI Strategy',
      'Fintech & Digital Transformation'
    ],
    years: ['1st Year (Core)', '2nd Year (Electives & Specialization)'],
    semesters: ['Trimester/Semester 1', 'Semester 2', 'Semester 3', 'Semester 4'],
    description: 'Strategic management case studies, financial modeling excel tools, HBR guides',
    iconName: 'Briefcase'
  },
  {
    id: 'pg-mtech',
    name: 'M.Tech / M.E. (Engineering)',
    stage: 'Postgraduate',
    streams: [
      'Computer Science & AI/ML',
      'VLSI & Embedded Systems',
      'Data Science & Cyber Security',
      'Thermal & Fluid Engineering',
      'Structural & Geotechnical Engineering',
      'Power Systems & Renewable Energy'
    ],
    years: ['1st Year (Coursework)', '2nd Year (Thesis / Project)'],
    semesters: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4'],
    description: 'Advanced engineering mathematics, research papers, specialized simulation tools',
    iconName: 'Cpu'
  },
  {
    id: 'pg-msc',
    name: 'M.Sc. (Master of Science)',
    stage: 'Postgraduate',
    streams: [
      'Data Science & Big Data Analytics',
      'Computer Science & Deep Learning',
      'Applied Mathematics & Cryptography',
      'Organic & Inorganic Chemistry',
      'Physics (Condensed Matter / Quantum)',
      'Biotechnology & Bioinformatics'
    ],
    years: ['1st Year', '2nd Year'],
    semesters: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4'],
    description: 'Advanced theoretical textbooks, research methodology, lab protocols',
    iconName: 'FlaskConical'
  },
  {
    id: 'pg-mcom',
    name: 'M.Com. (Master of Commerce)',
    stage: 'Postgraduate',
    streams: [
      'Advanced Accounting & Auditing',
      'Banking & Financial Services',
      'Corporate Governance & Business Ethics',
      'International Business & Trade Policy'
    ],
    years: ['1st Year', '2nd Year'],
    semesters: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4'],
    description: 'Corporate taxation treaties, forensic accounting, quantitative techniques',
    iconName: 'PieChart'
  },
  {
    id: 'pg-mca',
    name: 'MCA (Master of Computer Applications)',
    stage: 'Postgraduate',
    streams: [
      'Cloud Architecture & DevOps',
      'Enterprise Software Engineering',
      'Data Engineering & Artificial Intelligence',
      'Cybersecurity & Network Defense'
    ],
    years: ['1st Year', '2nd Year'],
    semesters: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4'],
    description: 'Advanced algorithms, design patterns, microservices architecture, system design',
    iconName: 'Terminal'
  },
  {
    id: 'pg-ma',
    name: 'M.A. (Master of Arts)',
    stage: 'Postgraduate',
    streams: [
      'Economics (Advanced Micro/Macro & Econometrics)',
      'English Literature & Critical Theory',
      'Clinical & Cognitive Psychology',
      'Political Science & Public Policy',
      'International Relations & Diplomacy'
    ],
    years: ['1st Year', '2nd Year'],
    semesters: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4'],
    description: 'Critical treatises, econometrics software guides, research reading material',
    iconName: 'Book'
  },
  {
    id: 'pg-llm',
    name: 'LLM (Master of Laws)',
    stage: 'Postgraduate',
    streams: [
      'Corporate & Commercial Law',
      'Intellectual Property Law (IPR)',
      'Constitutional & Administrative Law',
      'International Trade & Arbitration Law',
      'Cyber Law & Data Privacy'
    ],
    years: ['1-Year / 2-Year Program'],
    description: 'Comparative jurisprudence, Supreme court digests, international treaty collections',
    iconName: 'Scale'
  },

  // -------------------------------------------------------------
  // RESEARCH / HIGHER EDUCATION
  // -------------------------------------------------------------
  {
    id: 'research-phd',
    name: 'Ph.D. / Doctoral Research',
    stage: 'Research',
    streams: [
      'Computer Science & AI Research',
      'Engineering & Applied Technology',
      'Physical & Chemical Sciences',
      'Biological & Medical Sciences',
      'Management & Business Studies',
      'Humanities & Social Sciences',
      'Law & Public Policy'
    ],
    years: ['Year 1 (Coursework & Lit Review)', 'Year 2-3 (Experimental Research)', 'Year 4-5 (Thesis & Defense)'],
    description: 'Research methodology textbooks (Kothari), statistical analysis tools (SPSS/R/Python), LaTeX thesis guides',
    iconName: 'Microscope'
  },
  {
    id: 'research-postdoc',
    name: 'Post-Doctoral & Fellowships',
    stage: 'Research',
    streams: [
      'Senior Research Fellow (SRF)',
      'Junior Research Fellow (JRF)',
      'Postdoctoral Associate',
      'University Faculty Research'
    ],
    years: ['Active Research Grant Period'],
    description: 'High-impact journal publication templates, grant proposal guides, specialized equipment',
    iconName: 'Award'
  }
];

export const POPULAR_PROFILES: AcademicProfile[] = [
  {
    stage: 'Undergraduate',
    courseOrClass: 'B.E. / B.Tech (Engineering)',
    streamOrSpecialization: 'Computer Science & Engineering (CSE)',
    year: '2nd Year (Sophomore)',
    semester: 'Semester 3',
    label: 'B.Tech CSE — 2nd Year (Sem 3)'
  },
  {
    stage: 'School',
    courseOrClass: '10th Standard',
    board: 'CBSE',
    label: '10th Standard — CBSE Board'
  },
  {
    stage: 'School',
    courseOrClass: '12th Science',
    board: 'CBSE',
    streamOrSpecialization: 'PCM (Physics, Chem, Math)',
    label: '12th Science (PCM) — CBSE'
  },
  {
    stage: 'Undergraduate',
    courseOrClass: 'B.Com. (Bachelor of Commerce)',
    streamOrSpecialization: 'General Commerce',
    year: '2nd Year',
    label: 'B.Com — 2nd Year'
  },
  {
    stage: 'Postgraduate',
    courseOrClass: 'MBA / PGDM (Management)',
    streamOrSpecialization: 'Finance & Investment Banking',
    year: '1st Year (Core)',
    label: 'MBA — Finance (1st Year)'
  },
  {
    stage: 'School',
    courseOrClass: '1st Standard',
    board: 'CBSE',
    label: '1st Standard Primary Kit'
  },
  {
    stage: 'Diploma',
    courseOrClass: 'Polytechnic Diploma',
    streamOrSpecialization: 'Mechanical Engineering',
    year: '2nd Year (Sem 3 & 4)',
    label: 'Diploma Mech — 2nd Year'
  },
  {
    stage: 'Undergraduate',
    courseOrClass: 'MBBS / Medical & Dental',
    streamOrSpecialization: 'MBBS (Medicine & Surgery)',
    year: '1st Professional Year',
    label: 'MBBS — 1st Year Anatomy & Phys'
  }
];

export const DEFAULT_ACADEMIC_PROFILE: AcademicProfile = POPULAR_PROFILES[0];

export function getCoursesByStage(stage: EducationStage): EducationLevelOption[] {
  return EDUCATION_COURSES.filter((course) => course.stage === stage);
}

export function formatAcademicProfileLabel(profile?: Partial<AcademicProfile> | null): string {
  if (!profile || !profile.courseOrClass) return 'Select Your Class / Course';

  const parts: string[] = [profile.courseOrClass];

  if (profile.board) {
    parts.push(`(${profile.board})`);
  }

  if (profile.streamOrSpecialization) {
    parts.push(`• ${profile.streamOrSpecialization}`);
  }

  if (profile.year) {
    parts.push(`• ${profile.year}`);
  }

  if (profile.semester && profile.semester !== profile.year) {
    parts.push(`(${profile.semester})`);
  }

  return parts.join(' ');
}
