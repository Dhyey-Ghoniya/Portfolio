import type { CSSProperties } from 'react';
import { BrainCircuit, Code2, Database, LayoutTemplate, Sparkles, Wrench } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';

const skillGroups = [
  {
    title: 'Languages',
    subtitle: 'The syntax I think in',
    icon: Code2,
    color: '#d7ff3f',
    items: ['Java', 'JavaScript', 'Python', 'SQL', 'C++'],
  },
  {
    title: 'Frontend & backend',
    subtitle: 'Interfaces and APIs that stay simple',
    icon: LayoutTemplate,
    color: '#7dd3fc',
    items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    title: 'Databases',
    subtitle: 'Where the data lives',
    icon: Database,
    color: '#ffb38a',
    items: ['MongoDB', 'MySQL'],
  },
  {
    title: 'AI & data',
    subtitle: 'Turning raw input into results',
    icon: BrainCircuit,
    color: '#b69cff',
    items: ['Machine Learning', 'Data Analysis', 'OCR', 'Tesseract', 'Ollama'],
  },
  {
    title: 'Tools',
    subtitle: 'From idea to deployed',
    icon: Wrench,
    color: '#ffd166',
    items: ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code', 'Vercel', 'Render', 'Arduino'],
  },
  {
    title: 'Core CS',
    subtitle: 'Fundamentals that carry over',
    icon: Sparkles,
    color: '#86efac',
    items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Computer Networks'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHeading
          index="04"
          label="Skills"
          title={
            <>
              A toolkit built
              <br />
              <span className="text-lime">by shipping.</span>
            </>
          }
          lead="I learn tools when a project needs them. Here is what I reach for most, from the first wireframe to the final deploy."
        />

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <Reveal
                key={group.title}
                delay={index * 0.06}
                className="skill-card"
              >
                <div
                  className="skill-card-inner"
                  style={{ '--skill-color': group.color } as CSSProperties}
                >
                  <div className="skill-card-top">
                    <span className="skill-icon">
                      <Icon size={21} />
                    </span>
                    <span className="skill-number mono">0{index + 1}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.subtitle}</p>
                  <div className="chip-list">
                    {group.items.map((item) => (
                      <span className="chip chip--skill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
