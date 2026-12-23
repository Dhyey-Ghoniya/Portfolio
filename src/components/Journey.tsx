import { Award, Briefcase, Code2, HeartHandshake, Medal, Trophy } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';

const experience = [
  {
    period: 'Internship',
    role: 'Full-Stack Web Development Intern',
    org: 'Oasis Infobyte',
    points: [
      'Built an end-to-end MERN-stack pizza ordering and delivery platform with real-time visual pizza customization and dynamic order tracking.',
      'Developed Node.js / Express.js REST APIs with MongoDB, JWT authentication and role-based access control.',
      'Added administrative inventory control, Razorpay payment verification and automated low-stock email alerts with Nodemailer.',
    ],
    tags: ['MERN', 'REST APIs', 'JWT', 'Razorpay'],
    current: false,
  },
  {
    period: 'CHARUSAT',
    role: 'Event Organizer',
    org: 'Cognizance · AIML Department',
    points: [
      'Successfully organized and managed an event at Cognizance by the AIML Department, CHARUSAT.',
    ],
    tags: ['Event management', 'Leadership'],
    current: false,
  },
  {
    period: 'CHARUSAT',
    role: 'Active Member',
    org: 'NSS · CHARUSAT',
    points: ['Active member of the National Service Scheme at CHARUSAT.'],
    tags: ['Community', 'Volunteering'],
    current: true,
  },
];

const achievements = [
  {
    icon: Award,
    title: 'Algorithm Design: Mastering Computational Problem Solving',
    detail: 'Certificate · Coursera',
    note: 'Coursework on designing algorithms and solving computational problems.',
    tag: 'Certificate',
  },
  {
    icon: Medal,
    title: 'Data Analysis with Python',
    detail: 'Certificate · Coursera',
    note: 'Python-based data analysis and data handling.',
    tag: 'Certificate',
  },
  {
    icon: Briefcase,
    title: 'Technology Job Simulation',
    detail: 'Certificate · Deloitte, via Forage',
    note: 'Practical job simulation of technology consulting work.',
    tag: 'Certificate',
  },
  {
    icon: Trophy,
    title: 'TCS Hackathon',
    detail: 'Built the Smart To-Do List Assistant',
    note: 'An OCR and local-LLM pipeline that turns documents into actionable tasks.',
    tag: 'Hackathon',
  },
];

export default function Journey() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          index="05"
          label="Experience"
          title={
            <>
              Learned by doing.
              <br />
              <span className="text-lime">Shipped by trying.</span>
            </>
          }
          lead="An internship, hackathon builds and campus work that turned classroom ideas into things people use."
        />

        <div className="journey-grid">
          <div className="timeline">
            {experience.map((item, index) => (
              <Reveal className="timeline-item" key={item.role} delay={index * 0.08}>
                <div className="timeline-rail" aria-hidden="true">
                  <span className={item.current ? 'timeline-dot timeline-dot--current' : 'timeline-dot'} />
                </div>
                <div className="timeline-card">
                  <div className="timeline-top">
                    <span className="timeline-period mono">{item.period}</span>
                    {item.current ? <span className="edu-now">ongoing</span> : null}
                  </div>
                  <h3>{item.role}</h3>
                  <p className="timeline-org">
                    {index === 0 ? <Briefcase size={15} /> : <HeartHandshake size={15} />}
                    {item.org}
                  </p>
                  <ul className="timeline-list">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="chip-list">
                    {item.tags.map((tag) => (
                      <span className="chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="achievements">
            <Reveal>
              <p className="info-label achievements-label">Certificates &amp; achievements</p>
            </Reveal>
            <div className="achievement-grid">
              {achievements.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal
                    className="achievement-card"
                    key={item.title}
                    delay={0.06 + index * 0.07}
                  >
                    <div className="achievement-head">
                      <span className="achievement-icon">
                        <Icon size={20} />
                      </span>
                      <span className="achievement-tag mono">{item.tag}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="achievement-detail">{item.detail}</p>
                    <p className="achievement-note">{item.note}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
