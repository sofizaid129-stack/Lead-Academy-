export const ACADEMY_INFO = {
  name: 'LEAD Academy',
  tagline: 'Hub of Commerce & Arts',
  locationShort: 'Anantnag, Kashmir',
  addressShort: 'Near Axis Bank, K.P. Road, Anantnag',
  address: 'Near Axis Bank, K.P. Road, Anantnag, Jammu & Kashmir',
  email: 'info@leadacademy.in',
  phoneDisplay: '+91 95413 30418',
  phoneRaw: '+919541330418',
  whatsappNumber: '919541330418',
  instagramHandle: '@leadacademy321',
  instagramUrl: 'https://www.instagram.com/leadacademy321/',
  mapCoordinates: {
    lat: 33.7311,
    lng: 75.1487,
  },
} as const;

export const ACADEMY_IMAGES = {
  heroClassroom: '/src/assets/images/hero_classroom_kashmir_1797173607490.jpg',
  aboutLibrary: '/src/assets/images/about_academy_library_1797173609769.jpg',
  campusLecture: '/src/assets/images/campus_lecture_seminar_1797173610165.jpg',
  campusMentoring: '/src/assets/images/campus_study_discussion_1797173609678.jpg',
  facultyCommerce: '/src/assets/images/faculty_commerce_lead_1797173609224.jpg',
  facultyHumanities: '/src/assets/images/faculty_humanities_lead_1797173611074.jpg',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Results', href: '#results' },
  { label: 'Contact', href: '#contact' },
];

export interface SubjectDetail {
  title: string;
  summary: string;
}

export interface ProgrammeData {
  id: 'commerce' | 'arts';
  index: string;
  streamValue: 'Commerce' | 'Arts & Humanities';
  title: string;
  subtitle: string;
  overview: string;
  eligibility: string;
  format: string;
  demoNotice: string;
  subjects: SubjectDetail[];
}

export const PROGRAMMES: ProgrammeData[] = [
  {
    id: 'commerce',
    index: '01',
    streamValue: 'Commerce',
    title: 'Commerce',
    subtitle: 'Class 11 & 12 Academic Coaching',
    overview:
      'Designed for students building analytical command over accounting principles, business organisation, and economic reasoning. Teaching emphasises step-by-step problem solving, clear ledger work, and disciplined board-exam preparation.',
    eligibility: 'Students enrolled in Class 11 or Class 12 (JKBOSE / CBSE Commerce stream)',
    format: 'Classroom lectures, numerical practice sessions, and scheduled unit assessments',
    demoNotice: 'Illustrative syllabus overview — subject combinations and batch schedules editable by academy.',
    subjects: [
      {
        title: 'Accountancy',
        summary: 'Financial accounting foundations, partnership accounts, company statements, and methodical numerical practice.',
      },
      {
        title: 'Business Studies',
        summary: 'Principles of management, business finance, marketing frameworks, and structured case-study writing.',
      },
      {
        title: 'Economics',
        summary: 'Microeconomic theory, macroeconomic indicators, Indian economic development, and graphical analysis.',
      },
      {
        title: 'Applied Mathematics / Entrepreneurship',
        summary: 'Quantitative tools for commerce students, business calculations, and elective paper guidance.',
      },
    ],
  },
  {
    id: 'arts',
    index: '02',
    streamValue: 'Arts & Humanities',
    title: 'Arts & Humanities',
    subtitle: 'Class 11 & 12 Academic Coaching',
    overview:
      'Built for learners pursuing depth in social sciences, civic institutions, historical inquiry, and expressive writing. Sessions train students to construct well-reasoned arguments, interpret primary texts, and write crisp examination answers.',
    eligibility: 'Students enrolled in Class 11 or Class 12 (JKBOSE / CBSE Arts & Humanities stream)',
    format: 'Interactive seminars, structured answer-writing practice, and periodic written evaluations',
    demoNotice: 'Illustrative syllabus overview — elective options and timetable details editable by academy.',
    subjects: [
      {
        title: 'Political Science',
        summary: 'Constitutional frameworks, Indian politics, contemporary international relations, and conceptual clarity.',
      },
      {
        title: 'History',
        summary: 'Chronological mastery, regional and modern historical movements, and evidence-backed essay writing.',
      },
      {
        title: 'Sociology & Education',
        summary: 'Social institutions, cultural change, educational foundations, and concise analytical writing.',
      },
      {
        title: 'Economics & English Literature',
        summary: 'Core economic concepts paired with reading comprehension, textual analysis, and composition.',
      },
    ],
  },
];

export interface StrengthItem {
  number: string;
  title: string;
  description: string;
}

export const ACADEMY_STRENGTHS: StrengthItem[] = [
  {
    number: '01',
    title: 'Concept-focused learning',
    description:
      'Classroom instruction begins with first-principles clarity rather than rote memorisation, ensuring students understand why each accounting rule or historical argument works.',
  },
  {
    number: '02',
    title: 'Academic guidance',
    description:
      'Consistent mentorship helps students organise their weekly study plans, choose appropriate subject combinations, and prepare thoughtfully for university pathways.',
  },
  {
    number: '03',
    title: 'Structured study programmes',
    description:
      'Every syllabus is paced across clear academic terms with planned completion milestones, leaving dedicated weeks for full-length revision before board examinations.',
  },
  {
    number: '04',
    title: 'Regular assessments',
    description:
      'Scheduled chapter tests and evaluated answer scripts identify gaps early and train students in time management and structured exam presentation.',
  },
  {
    number: '05',
    title: 'Supportive learning environment',
    description:
      'Calm, focused classrooms on K.P. Road encourage students to ask questions freely, discuss difficult topics with teachers, and stay academically consistent.',
  },
];

export interface FacultyProfile {
  id: string;
  slotLabel: string;
  namePlaceholder: string;
  role: string;
  subjects: string;
  qualificationPlaceholder: string;
  image?: string;
  imageNote: string;
}

export const FACULTY_PLACEHOLDERS: FacultyProfile[] = [
  {
    id: 'fac-01',
    slotLabel: 'Faculty Profile 01 · Demo Placeholder',
    namePlaceholder: 'Faculty Name (To Be Confirmed)',
    role: 'Senior Commerce Faculty',
    subjects: 'Accountancy & Financial Studies',
    qualificationPlaceholder: 'M.Com / B.Ed · Experience details pending confirmation',
    image: ACADEMY_IMAGES.facultyCommerce,
    imageNote: 'Representative editorial portrait — to be replaced with authentic faculty photograph.',
  },
  {
    id: 'fac-02',
    slotLabel: 'Faculty Profile 02 · Demo Placeholder',
    namePlaceholder: 'Faculty Name (To Be Confirmed)',
    role: 'Senior Humanities Faculty',
    subjects: 'Political Science & History',
    qualificationPlaceholder: 'M.A. / NET · Experience details pending confirmation',
    image: ACADEMY_IMAGES.facultyHumanities,
    imageNote: 'Representative editorial portrait — to be replaced with authentic faculty photograph.',
  },
  {
    id: 'fac-03',
    slotLabel: 'Faculty Profile 03 · Demo Placeholder',
    namePlaceholder: 'Faculty Name (To Be Confirmed)',
    role: 'Economics Educator',
    subjects: 'Microeconomics & Indian Economy',
    qualificationPlaceholder: 'M.A. Economics · Qualification details pending confirmation',
    imageNote: 'Portrait slot reserved for academy faculty photography.',
  },
  {
    id: 'fac-04',
    slotLabel: 'Faculty Profile 04 · Demo Placeholder',
    namePlaceholder: 'Faculty Name (To Be Confirmed)',
    role: 'Business & Humanities Educator',
    subjects: 'Business Studies & Sociology',
    qualificationPlaceholder: 'Postgraduate Qualification · Pending academy confirmation',
    imageNote: 'Portrait slot reserved for academy faculty photography.',
  },
];

export interface AchievementSlot {
  id: string;
  slotCode: string;
  stream: 'Commerce' | 'Arts & Humanities';
  title: string;
  studentPlaceholder: string;
  scorePlaceholder: string;
  sessionPlaceholder: string;
  note: string;
}

export const ACHIEVEMENT_PLACEHOLDERS: AchievementSlot[] = [
  {
    id: 'ach-01',
    slotCode: 'Record Slot 01',
    stream: 'Commerce',
    title: 'Class 12 Board Distinction',
    studentPlaceholder: 'Student Name — Pending Academy Record',
    scorePlaceholder: 'Verified Marks / Percentage (To Be Added)',
    sessionPlaceholder: 'Academic Session · JKBOSE / CBSE',
    note: 'Reserved for official distinction holder photograph and verified board score.',
  },
  {
    id: 'ach-02',
    slotCode: 'Record Slot 02',
    stream: 'Arts & Humanities',
    title: 'Class 12 Humanities Top Performer',
    studentPlaceholder: 'Student Name — Pending Academy Record',
    scorePlaceholder: 'Verified Marks / Percentage (To Be Added)',
    sessionPlaceholder: 'Academic Session · JKBOSE / CBSE',
    note: 'Reserved for official Humanities stream topper name and verified subject scores.',
  },
  {
    id: 'ach-03',
    slotCode: 'Record Slot 03',
    stream: 'Commerce',
    title: 'Subject Merit — Accountancy & Economics',
    studentPlaceholder: 'Student Name — Pending Academy Record',
    scorePlaceholder: 'Verified Subject Score (To Be Added)',
    sessionPlaceholder: 'Academic Session · JKBOSE / CBSE',
    note: 'Reserved for verified subject-level excellence and university entrance admissions.',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  figureNumber: string;
  category: string;
  caption: string;
  layout: 'wide' | 'standard';
}

export const CAMPUS_GALLERY: GalleryPhoto[] = [
  {
    id: 'gal-01',
    src: ACADEMY_IMAGES.campusLecture,
    alt: 'Senior educator delivering a Humanities seminar lecture to attentive students',
    figureNumber: 'Fig. 01',
    category: 'Classroom Lectures',
    caption: 'Structured classroom sessions combining board explanation with active handwritten note-taking.',
    layout: 'wide',
  },
  {
    id: 'gal-02',
    src: ACADEMY_IMAGES.heroClassroom,
    alt: 'Students studying market equilibrium and economics graphs in a sunlit classroom',
    figureNumber: 'Fig. 02',
    category: 'Commerce Studio',
    caption: 'Economics and Accountancy instruction grounded in visual graphs and step-by-step derivations.',
    layout: 'standard',
  },
  {
    id: 'gal-03',
    src: ACADEMY_IMAGES.campusMentoring,
    alt: 'Educator mentoring two students over open accountancy ledgers and textbooks',
    figureNumber: 'Fig. 03',
    category: 'Doubt Clearing & Mentoring',
    caption: 'Small-group academic reviews helping students refine answer structure and resolve doubts.',
    layout: 'standard',
  },
  {
    id: 'gal-04',
    src: ACADEMY_IMAGES.aboutLibrary,
    alt: 'Quiet study hall and library room lined with wooden bookshelves and natural light',
    figureNumber: 'Fig. 04',
    category: 'Study Environment',
    caption: 'Quiet reading space dedicated to reference study across Commerce and Humanities subjects.',
    layout: 'standard',
  },
];

export type FaqCategory = 'Admissions' | 'Fee Structure' | 'Class Timings';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  placeholderNote?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-01',
    category: 'Admissions',
    question: 'Who is eligible to enrol in the Commerce and Arts & Humanities programmes?',
    answer:
      'Admissions are open to students entering or currently enrolled in Class 11 and Class 12 under JKBOSE or CBSE. Students transitioning from Class 10 who are deciding between Commerce and Arts & Humanities may also request a stream-counselling session with our faculty.',
  },
  {
    id: 'faq-02',
    category: 'Admissions',
    question: 'What is the admission process at LEAD Academy?',
    answer:
      'Students and parents can start by submitting the online enquiry form, messaging us on WhatsApp at +91 95413 30418, or visiting the academy office near Axis Bank on K.P. Road, Anantnag. After reviewing subject combinations and academic goals, students are placed into the appropriate stream batch.',
  },
  {
    id: 'faq-03',
    category: 'Admissions',
    question: 'Can students enrol for selected subjects instead of the full stream?',
    answer:
      'Yes, subject-specific coaching options—such as Accountancy and Economics in Commerce or Political Science and History in Arts—can be discussed during admission counselling so each student receives support aligned with their school subject choices.',
    placeholderNote: 'Editable demo policy — confirm final subject-wise enrolment rules with academy administration.',
  },
  {
    id: 'faq-04',
    category: 'Fee Structure',
    question: 'How is the fee structure determined for Commerce and Arts batches?',
    answer:
      'Tuition fees depend on the chosen class (Class 11 or Class 12), stream, and whether the student enrols for the complete subject package or individual subjects. To ensure accuracy, official session fee details are shared directly at the K.P. Road admissions desk or on request via WhatsApp.',
    placeholderNote: 'Exact fee schedule intentionally omitted until verified figures are provided by LEAD Academy.',
  },
  {
    id: 'faq-05',
    category: 'Fee Structure',
    question: 'Are monthly or term-wise fee instalment options available for parents?',
    answer:
      'The academy aims to keep payment schedules transparent and practical for families. Parents may enquire at the admissions office regarding term-wise or monthly instalment arrangements and applicable academic study material inclusions.',
    placeholderNote: 'Editable demo note — instalment schedule and inclusions to be confirmed by the academy.',
  },
  {
    id: 'faq-06',
    category: 'Class Timings',
    question: 'What are the typical class timings for Commerce and Arts students?',
    answer:
      'Batches are scheduled around regular school hours, with dedicated morning and afternoon time slots so Class 11 and Class 12 students can attend both school and coaching comfortably without overlap.',
    placeholderNote: 'Exact batch start and end hours are updated at the beginning of each academic session.',
  },
  {
    id: 'faq-07',
    category: 'Class Timings',
    question: 'Are Commerce and Arts classes conducted separately, and do timings adjust across seasons?',
    answer:
      'Yes. Commerce and Arts & Humanities students attend separate, stream-focused classrooms tailored to their respective syllabi. In keeping with Anantnag’s academic calendar, batch timings are thoughtfully adjusted during winter months and board-examination revision periods.',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
