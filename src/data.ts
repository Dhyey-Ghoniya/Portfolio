export type ProjectCategory = 'AI / ML' | 'Web' | 'Full Stack';

export type ProjectVisualType =
  | 'notes'
  | 'dashboard'
  | 'cart'
  | 'vision'
  | 'tracker'
  | 'attend';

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
  links: { repo: string; live: string };
}

/*
 * EDIT ME: all portfolio content lives in this file.
 * Replace the sample name, email, social links and project details with your own.
 */
export const profile = {
  name: 'Aarav Mehta',
  shortName: 'Aarav',
  initials: 'AM',
  degree: "B.Tech CSE '28",
  role: 'Full-stack developer & AI tinkerer',
  location: 'Pune, India',
  timezone: 'IST · UTC+5:30',
  email: 'hello@aaravmehta.dev',
  availability: 'Open to SDE internships · 2027',
  tagline: 'I build software that thinks, moves and matters.',
  bio: "I'm a third-year B.Tech Computer Science student who turns messy ideas into polished web experiences and intelligent systems. I care about clean interfaces, solid fundamentals and shipping things people actually enjoy using.",
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'LeetCode', href: 'https://leetcode.com/' },
    { label: 'X / Twitter', href: 'https://x.com/' },
  ],
};

export const heroStats = [
  { value: 8.9, suffix: '', label: 'CGPA / 10', decimals: 1 },
  { value: 12, suffix: '+', label: 'Projects built', decimals: 0 },
  { value: 500, suffix: '+', label: 'DSA problems', decimals: 0 },
  { value: 4, suffix: '', label: 'Hackathons', decimals: 0 },
];

export const projectFilters = ['All', 'AI / ML', 'Web', 'Full Stack'] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export const projects: Project[] = [
  {
    id: 'neuronotes',
    number: '01',
    title: 'NeuroNotes',
    tagline: 'Turn any PDF into an active recall loop.',
    category: 'AI / ML',
    year: '2025',
    accent: '#d7ff3f',
    visual: 'notes',
    summary:
      'An AI study companion that reads dense PDFs and turns them into short summaries, flashcards and quiz questions.',
    problem:
      'Re-reading notes feels productive but rarely sticks. Students need a fast way to switch from passive reading to active recall, without building their own study system.',
    approach:
      'I built a retrieval-augmented pipeline that chunks uploaded PDFs, finds the most relevant passages and generates focused summaries and question cards. A React workspace keeps notes, flashcards and quiz history in one place.',
    highlights: [
      'Streaming summaries with page-level citations',
      'Auto-generated flashcards with spaced repetition',
      'Quiz mode that adapts to weak topics',
      'Works with lecture slides, textbooks and handwritten scans',
    ],
    stack: ['React', 'FastAPI', 'LangChain', 'Postgres', 'OpenAI'],
    metrics: [
      { value: '3.2×', label: 'faster revision' },
      { value: '10k+', label: 'notes processed' },
      { value: '92%', label: 'quiz accuracy' },
    ],
    links: { repo: 'https://github.com/', live: 'https://example.com/' },
  },
  {
    id: 'codepulse',
    number: '02',
    title: 'CodePulse',
    tagline: 'A calm dashboard for a noisy developer life.',
    category: 'Web',
    year: '2025',
    accent: '#7dd3fc',
    visual: 'dashboard',
    summary:
      'A personal analytics dashboard that pulls GitHub activity, DSA practice and project milestones into one focused view.',
    problem:
      'Progress gets lost across GitHub, coding platforms and a dozen browser tabs. It is hard to see whether you are actually improving or just staying busy.',
    approach:
      'I created a modular dashboard with cached API calls, weekly streaks and contribution heatmaps. The UI uses small, readable charts instead of vanity metrics so the focus stays on consistency.',
    highlights: [
      'GitHub and LeetCode data in a single weekly view',
      'Contribution heatmap with streak tracking',
      'Goal setting and weekly review notes',
      'Responsive chart layouts built without a chart library',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GitHub API', 'Redis'],
    metrics: [
      { value: '38%', label: 'faster page load' },
      { value: '7', label: 'data sources' },
      { value: '100', label: 'Lighthouse score' },
    ],
    links: { repo: 'https://github.com/', live: 'https://example.com/' },
  },
  {
    id: 'campuscart',
    number: '03',
    title: 'CampusCart',
    tagline: 'The student marketplace that lives on your campus.',
    category: 'Full Stack',
    year: '2025',
    accent: '#ffb38a',
    visual: 'cart',
    summary:
      'A verified peer-to-peer marketplace where students buy, sell and rent textbooks, gadgets and hostel essentials.',
    problem:
      'Campus buy-and-sell groups are scattered across chat apps. Listings get buried, buyers disappear and there is no simple way to know who is a verified student.',
    approach:
      'I designed a mobile-first marketplace with college email verification, real-time chat, saved listings and a simple moderation flow. Sellers can mark items as sold in one tap.',
    highlights: [
      'College email verification for safer trades',
      'Real-time chat with image sharing',
      'Smart filters for category, price and hostel block',
      'Seller dashboard with listing analytics',
    ],
    stack: ['React Native', 'Node.js', 'Express', 'MongoDB', 'Socket.IO'],
    metrics: [
      { value: '600+', label: 'beta students' },
      { value: '1.2k', label: 'items listed' },
      { value: '<2s', label: 'chat latency' },
    ],
    links: { repo: 'https://github.com/', live: 'https://example.com/' },
  },
  {
    id: 'visionguard',
    number: '04',
    title: 'VisionGuard',
    tagline: 'Real-time safety detection at the edge.',
    category: 'AI / ML',
    year: '2024',
    accent: '#b69cff',
    visual: 'vision',
    summary:
      'A computer vision system that detects helmets and safety vests from live camera feeds and flags unsafe zones.',
    problem:
      'Manual safety checks on large sites are slow and inconsistent. A useful system must work in real time, handle poor lighting and run on affordable hardware.',
    approach:
      'I trained a YOLOv8 model on a custom dataset, optimised inference for a Raspberry Pi and built a lightweight web dashboard for alerts, snapshots and daily safety reports.',
    highlights: [
      '17 FPS inference on a Raspberry Pi 4',
      'Helmet and safety-vest detection with confidence scoring',
      'Zone-based alerts with snapshot evidence',
      'Daily PDF safety reports for supervisors',
    ],
    stack: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV', 'Flask'],
    metrics: [
      { value: '94.6%', label: 'mAP@50' },
      { value: '17 FPS', label: 'edge inference' },
      { value: '3', label: 'hazard classes' },
    ],
    links: { repo: 'https://github.com/', live: 'https://example.com/' },
  },
  {
    id: 'leettrace',
    number: '05',
    title: 'LeetTrace',
    tagline: 'Spaced repetition for data structures and algorithms.',
    category: 'Web',
    year: '2024',
    accent: '#ffd166',
    visual: 'tracker',
    summary:
      'A revision tracker that schedules DSA problems by confidence so weak topics come back before you forget them.',
    problem:
      'Solving 500 problems means little if the patterns fade. Most trackers record what you solved, not what you actually remember.',
    approach:
      'I mapped problems to patterns such as sliding window, graphs and DP, then added confidence-based review intervals. A simple review queue tells you what to revisit each day.',
    highlights: [
      'Pattern-based problem library with tags',
      'Confidence ratings that tune review intervals',
      'Daily review queue and streak calendar',
      'Import from LeetCode submission history',
    ],
    stack: ['React', 'TypeScript', 'IndexedDB', 'Zustand', 'Chart.js'],
    metrics: [
      { value: '450+', label: 'patterns mapped' },
      { value: '21', label: 'day avg. streak' },
      { value: '100%', label: 'offline-first' },
    ],
    links: { repo: 'https://github.com/', live: 'https://example.com/' },
  },
  {
    id: 'smartattend',
    number: '06',
    title: 'SmartAttend',
    tagline: 'Attendance that takes seconds, not minutes.',
    category: 'Full Stack',
    year: '2024',
    accent: '#86efac',
    visual: 'attend',
    summary:
      'A QR and face-verified attendance system that replaces roll calls and gives teachers live class insights.',
    problem:
      'Roll calls eat into lecture time, and shared QR codes make attendance easy to game. Teachers also lack a quick view of who is falling behind.',
    approach:
      'I combined rotating QR codes with optional face verification, built a teacher dashboard for live attendance and added CSV exports with attendance-shortage alerts.',
    highlights: [
      'Rotating QR codes that expire every 15 seconds',
      'Face verification as a second factor',
      'Live teacher dashboard with shortage alerts',
      'One-click CSV and PDF reports',
    ],
    stack: ['Next.js', 'Python', 'PostgreSQL', 'face_recognition', 'Docker'],
    metrics: [
      { value: '8s', label: 'avg. attendance time' },
      { value: '99.2%', label: 'verification accuracy' },
      { value: '40+', label: 'classes piloted' },
    ],
    links: { repo: 'https://github.com/', live: 'https://example.com/' },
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
  'Problem solving',
  'UI engineering',
  'Open source',
  'DSA',
  'Shipping side projects',
];
