export type ProjectCategory = 'AI / ML' | 'Web' | 'Full Stack' | 'IoT';

export type ProjectVisualType = 'interview' | 'travel' | 'pizza' | 'robot' | 'salon';

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  accent: string;
  visual: ProjectVisualType;
  image: string;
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
  { value: 5, suffix: '', label: 'Featured projects', decimals: 0 },
  { value: 1, suffix: '', label: 'Internship', decimals: 0 },
  { value: 25, suffix: '', label: 'Certificates', decimals: 0 },
];

export const projectFilters = ['All', 'AI / ML', 'Full Stack', 'IoT'] as const;
export type ProjectFilter = (typeof projectFilters)[number];

export const projects: Project[] = [
  {
    id: 'ace-interview',
    number: '01',
    title: 'Ace the Interview AI',
    tagline: 'Mock interviews that sound real and show what to fix.',
    category: 'AI / ML',
    year: '2026',
    accent: '#b69cff',
    visual: 'interview',
    image: 'https://image.thum.io/get/width/1200/crop/750/noanimate/https://ace-the-interview-ai.vercel.app',
    summary:
      'An AI mock interview and career readiness platform. It runs voice-based mock interviews, scores answers, parses resumes and tracks progress on a dashboard.',
    problem:
      'Candidates practice answers alone and get no feedback. They cannot see which skills are weak or how well their resume matches a target job.',
    approach:
      'Built with a teammate as a React and Node.js monorepo. Server-side Gemini calls generate adaptive questions and score answers, with rate limits and a offline fallback. A resume builder turns profile data into ATS-friendly layouts, and a JWT-protected admin panel manages accounts with audit logs.',
    highlights: [
      'Voice-based mock interviews with adaptive questions',
      'Readiness dashboard with competency bars and a 7-day trend',
      'Resume builder with 4 ATS-friendly templates',
      'Career Vault matches skills to job descriptions with clear scores',
      'Admin panel with role-based access, rate limits and audit logs',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'JWT', 'Tailwind CSS'],
    metrics: [
      { value: '4', label: 'resume templates' },
      { value: '7', label: 'dashboard widgets' },
      { value: '10 / 15m', label: 'AI rate limit' },
    ],
    links: {
      repo: 'https://github.com/TheNameIsVishvesh/ace-the-interview-ai',
      live: 'https://ace-the-interview-ai.vercel.app',
    },
  },
  {
    id: 'trippilot',
    number: '02',
    title: 'TripPilot AI',
    tagline: 'One prompt turns into a full trip plan.',
    category: 'Full Stack',
    year: '2026',
    accent: '#ffd166',
    visual: 'travel',
    image: 'https://raw.githubusercontent.com/Dhyey-Ghoniya/TripPilot-AI/main/client/public/images/stitch/hero_udaipur_palace.jpg',
    summary:
      'An AI travel copilot built around a central Trip object. It plans trips, routes days on a map, checks the weather, tracks budgets and shares the plan with friends.',
    problem:
      'Trip planning is spread across many tabs: flights, stays, maps, weather and budgets. One small change, like a cheaper Day 3, means redoing the plan by hand.',
    approach:
      'Built as a React and Node.js platform with a trip-centric data model. A chat planner works without an API key and can use Gemini or OpenAI when a key is set. OpenStreetMap and OSRM handle routing, Open-Meteo gives live forecasts, and MongoDB with JWT auth stores trips, budgets and share codes.',
    highlights: [
      'AI chat that edits the itinerary with plain commands',
      'Day-by-day plan with drag-and-drop reordering',
      'Map routing across 7 transport modes and live weather',
      'Multi-currency budgets, expense splitting and group trips',
      'Admin portal for users, provider health and moderation',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'OpenStreetMap', 'OSRM', 'Open-Meteo'],
    metrics: [
      { value: '9', label: 'core modules' },
      { value: '7', label: 'transport modes' },
      { value: '7-day', label: 'weather forecast' },
    ],
    links: { repo: 'https://github.com/Dhyey-Ghoniya/TripPilot-AI' },
  },
  {
    id: 'pizzacraft',
    number: '03',
    title: 'PizzaCraft',
    tagline: 'Build your pizza, pay and track it live.',
    category: 'Full Stack',
    year: '2026',
    accent: '#ffb38a',
    visual: 'pizza',
    image: 'https://image.thum.io/get/width/1200/crop/750/wait/10/noanimate/https://pizzacraft-tau.vercel.app/login',
    summary:
      'A full-stack pizza delivery app built during my Oasis Infobyte internship. Users build a custom pizza with a live photo preview, pay in test mode and track each order stage.',
    problem:
      'Pizza orders often lose detail between the kitchen and the customer. Custom choices like crust, sauce and toppings are hard to show clearly, and stock runs out without warning.',
    approach:
      'Built as a MERN stack app: React 19 and Vite on the client, Express and MongoDB on the server. The builder stacks transparent image layers for crust, sauce, cheese and toppings in real time. Razorpay test mode handles checkout, JWT and bcrypt secure the accounts, and Nodemailer sends verify and low-stock emails. An admin panel tracks orders and inventory and deducts stock on each paid order.',
    highlights: [
      'Live custom pizza builder with photo-realistic layers',
      'Secure sign-up with email verification and JWT sessions',
      'Razorpay test checkout with signature checks',
      'Order tracking from placed to delivered',
      'Admin dashboard with low-stock alerts and auto stock deduction',
    ],
    stack: ['React 19', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Razorpay', 'JWT', 'Nodemailer'],
    metrics: [
      { value: '4', label: 'pizza layers' },
      { value: '5', label: 'order stages' },
      { value: '20', label: 'low-stock alert' },
    ],
    links: {
      repo: 'https://github.com/Dhyey-Ghoniya/OIBSIP_Web_Development_Designing_1',
      live: 'https://pizzacraft-tau.vercel.app',
    },
  },
  {
    id: 'human-following-robot',
    number: '04',
    title: 'Human Following Robot',
    tagline: 'A small robot that finds you and keeps its distance.',
    category: 'IoT',
    year: '2024',
    accent: '#86efac',
    visual: 'robot',
    image: 'https://raw.githubusercontent.com/Dhyey-Ghoniya/human-following-robot/main/diagram.jpg',
    summary:
      'An Arduino robot that follows a person and holds a safe gap. It reads distance with an ultrasonic sensor, tracks the person with two IR sensors and drives two motors with PWM speed control.',
    problem:
      'Carrying things by hand is slow, and a simple robot can crash into the person it follows. The robot must move forward, stop, back off and turn on its own without a remote.',
    approach:
      'Built on an Arduino with an HC-SR04 ultrasonic sensor, two IR sensors and an L298N motor driver for two DC motors. The loop measures distance and keeps a 10 to 30 cm band: it drives forward inside the band, backs off below 10 cm and stops when the path is clear. The IR sensors trigger a pivot turn toward the person, and PWM sets separate speeds for the left and right motors.',
    highlights: [
      'Follows a person and holds a 10 to 30 cm gap',
      'Backs off when the person gets closer than 10 cm',
      'IR sensors steer the robot left or right',
      'PWM motor control for smooth speed changes',
      'Runs fully on board, with no remote or phone',
    ],
    stack: ['Arduino', 'C++', 'HC-SR04', 'IR Sensors', 'L298N', 'DC Motors'],
    metrics: [
      { value: '10–30', label: 'cm follow band' },
      { value: '2', label: 'IR sensors' },
      { value: '75', label: 'PWM speed cap' },
    ],
    links: { repo: 'https://github.com/Dhyey-Ghoniya/human-following-robot' },
  },
  {
    id: 'trimtech',
    number: '05',
    title: 'TrimTech',
    tagline: 'One dashboard for bookings, staff, stock and billing.',
    category: 'Full Stack',
    year: '2026',
    accent: '#7dd3fc',
    visual: 'salon',
    image: 'https://image.thum.io/get/width/1200/crop/750/noanimate/https://trim-tech-salon-automation-system.vercel.app',
    summary:
      'A salon management system for Indian salons. It handles appointments, staff schedules, inventory, GST-ready billing and reports, with separate dashboards for clients, employees and owners.',
    problem:
      'Salons track bookings, staff and stock in notebooks or spreadsheets. Double bookings, low stock and unpaid bills slip through, and owners cannot see daily revenue or top services.',
    approach:
      'Built as a MERN stack app with React 18 on the client, Express and MongoDB on the server. JWT and bcrypt secure three roles: client, employee and owner, and each role lands on its own dashboard. Clients book from category to slot and pay with a GST invoice. Owners manage services, staff, stock and reports, and can export data as CSV. Socket.io pushes live updates, and simple rules suggest a slot, spot peak hours and answer common questions.',
    highlights: [
      'Role-based dashboards for clients, employees and owners',
      'Booking flow: category, service, employee, date, slot and pay',
      'Staff schedule, availability status and leave requests',
      'Inventory with low-stock alerts and auto stock tracking',
      'Daily revenue, top services and staff reports with CSV export',
      'Rule-based FAQ chatbot and peak hour detection',
    ],
    stack: ['React 18', 'React Router', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Socket.io'],
    metrics: [
      { value: '3', label: 'role dashboards' },
      { value: '5', label: 'booking steps' },
      { value: 'GST', label: 'ready invoices' },
    ],
    links: {
      repo: 'https://github.com/TheNameIsVishvesh/TrimTech-Salon-Automation-System',
      live: 'https://trim-tech-salon-automation-system.vercel.app',
    },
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
  'IoT & embedded systems',
  'Shipping real projects',
];
