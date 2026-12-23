export type ProjectCategory = 'AI / ML' | 'Web' | 'Full Stack';

export type ProjectVisualType = 'notes' | 'salon';

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  accent: string;
  visual: ProjectVisualType;
  summary: string;
  problem: string;
  approach: string;
  highlights: string[];
  stack: string[];
  metrics: { value: string; label: string }[];
  links: { repo?: string; live?: string };
}

/*
 * Portfolio content for Dhyey Ghoniya.
 * All details come from the resume (Dhyey_Resume.pdf).
 */
export const profile = {
  name: 'Dhyey Ghoniya',
  shortName: 'Dhyey',
  initials: 'DG',
  degree: "B.Tech CSE '28",
  role: 'Full-stack developer & AI builder',
  location: 'Gujarat, India',
  timezone: 'IST · UTC+5:30',
  email: 'dhyeyghoniya28@gmail.com',
  resume: '/Dhyey_Resume.pdf',
  certificates: 'https://drive.google.com/drive/folders/188Wir6ajQ98GWM5ZIfJx6aJ9QuqKq9b1?usp=sharing',
  availability: 'Open to SDE internships · 2028',
  tagline: 'I build software that thinks, moves and matters.',
  bio: "I'm a third-year B.Tech Computer Science student at CSPIT, CHARUSAT University. I build full-stack web and AI-powered applications from real-world requirements, and I care about clean interfaces, solid fundamentals and software that people actually use.",
  socials: [
    { label: 'GitHub', href: 'https://github.com/Dhyey-Ghoniya' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dhyey-ghoniya' },
    { label: 'Email', href: 'mailto:dhyeyghoniya28@gmail.com' },
  ],
};

export const heroStats = [
  { value: 7.61, suffix: '', label: 'CGPA / 10', decimals: 2 },
  { value: 2, suffix: '', label: 'Featured projects', decimals: 0 },
  { value: 1, suffix: '', label: 'Internship', decimals: 0 },
  { value: 25, suffix: '', label: 'Certificates', decimals: 0 },
];

export const projectFilters = ['All', 'AI / ML', 'Full Stack'] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export const projects: Project[] = [
  {
    id: 'smart-todo',
    number: '01',
    title: 'Smart To-Do List Assistant',
    tagline: 'Turn any document or image into actionable tasks.',
    category: 'AI / ML',
    year: '2025',
    accent: '#d7ff3f',
    visual: 'notes',
    summary:
      'An intelligent document-processing pipeline built for the TCS Hackathon. It reads unstructured documents and images and converts them into structured, actionable tasks.',
    problem:
      'Tasks are buried across PDFs, spreadsheets, emails and photos. Reading them by hand is slow, and automated extraction is useless if users cannot trust or correct the output.',
    approach:
      'I combined Tesseract OCR, PDF and CSV parsers with local LLMs running on Ollama. The pipeline extracts tasks from mixed file formats and presents them in a Preview – Edit – Approve workflow, so users review and correct every AI-generated task before it is saved.',
    highlights: [
      'Document pipeline with Tesseract OCR and PDF / CSV parsers',
      'Local LLMs via Ollama turn raw text into structured tasks',
      'Preview – Edit – Approve workflow for full review control',
      'Multi-format file validation with high extraction accuracy',
    ],
    stack: ['Python', 'Tesseract OCR', 'Ollama', 'LLM', 'PDF / CSV Parsers'],
    metrics: [
      { value: '3+', label: 'input formats' },
      { value: 'OCR + LLM', label: 'extraction pipeline' },
      { value: '100%', label: 'user review control' },
    ],
    links: { repo: 'https://github.com/Dhyey-Ghoniya' },
  },
  {
    id: 'trimtech',
    number: '02',
    title: 'TrimTech',
    tagline: 'Salon operations, automated end to end.',
    category: 'Full Stack',
    year: '2025',
    accent: '#7dd3fc',
    visual: 'salon',
    summary:
      'A full-stack salon automation platform with role-based dashboards for clients, employees and owners. It brings appointments, billing and inventory into one place.',
    problem:
      'Salons juggle bookings on calls, billing on paper and stock in spreadsheets. Owners lack a live view of the day, and double bookings are common during peak hours.',
    approach:
      'I built a React and Node.js platform with separate dashboards for clients, employees and owners. JWT authentication secures each role, Socket.io keeps appointment slots in sync in real time, and demand analytics help owners plan their day.',
    highlights: [
      'Role-based dashboards for Client, Employee and Owner',
      'Real-time slot management with Socket.io',
      'Appointment scheduling, billing and inventory tracking',
      'Demand analytics to automate daily operations and bookings',
    ],
    stack: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'JWT'],
    metrics: [
      { value: '3', label: 'role-based dashboards' },
      { value: 'Real-time', label: 'slot management' },
      { value: 'JWT', label: 'secure authentication' },
    ],
    links: { repo: 'https://github.com/Dhyey-Ghoniya' },
  },
];

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Academics' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const marqueeItems = [
  'Full-stack development',
  'AI / machine learning',
  'MERN stack',
  'Problem solving',
  'REST APIs',
  'OCR & local LLMs',
  'Shipping real projects',
];
