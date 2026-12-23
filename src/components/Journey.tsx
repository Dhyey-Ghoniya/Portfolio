import { Briefcase, Code2, Medal, Target, Trophy } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';

const experience = [
  {
    period: 'Aug 2025 — Present',
    role: 'Technical Lead',
    org: 'Coding Club · University Chapter',
    points: [
      'Lead a team of 8 builders and run weekly DSA sprints for juniors.',
      'Mentor 120+ students through their first hackathons and open-source PRs.',
      'Designed and shipped the club portal used for event registrations.',
    ],
    tags: ['Leadership', 'DSA', 'Mentoring'],
    current: true,
  },
  {
    period: 'May 2025 — Jul 2025',
    role: 'Web Development Intern',
    org: 'Nexora Labs · Remote',
    points: [
      'Built reusable React components for an internal analytics dashboard.',
      'Reduced dashboard load time by 38% with code splitting and smarter caching.',
      'Wrote component docs and paired with designers on a new design system.',
    ],
    tags: ['React', 'TypeScript', 'Performance'],
    current: false,
  },
  {
    period: 'Jan 2025 — Present',
    role: 'Open Source Contributor',
    org: 'Student developer tools · Remote',
    points: [
      'Contributed bug fixes and documentation to open-source learning tools.',
      'Reviewed pull requests and helped first-time contributors get started.',
    ],
    tags: ['Open Source', 'Git', 'Community'],
    current: true,
  },
];

const achievements = [
  {
    icon: Trophy,
    title: 'Smart India Hackathon',
    detail: 'National finalist · 2025',
    note: 'Built an accessibility-first study app with a team of six.',
    tag: 'Hackathon',
  },
  {
    icon: Medal,
    title: 'NPTEL Programming in Java',
    detail: 'Top 2% certificate · 2024',
    note: 'Scored 96% in the final certification exam.',
    tag: 'Academics',
  },
  {
    icon: Target,
    title: '500+ DSA problems',
    detail: 'LeetCode & Codeforces',
    note: 'Consistent practice across arrays, graphs, DP and greedy patterns.',
    tag: 'Problem solving',
  },
  {
    icon: Code2,
    title: 'Best UI/UX at college hackathons',
    detail: '2× winner · 2024—2025',
    note: 'Recognised for clean interfaces and thoughtful prototype flows.',
    tag: 'Design',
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
          lead="Internships, community work and a few late nights that turned classroom ideas into things people use."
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
                    <Briefcase size={15} />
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
              <p className="info-label achievements-label">Achievements</p>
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
