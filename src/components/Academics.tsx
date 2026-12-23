import { motion, useReducedMotion } from 'framer-motion';
import { BookMarked, GraduationCap, School } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';

const education = [
  {
    period: '2024 — 2028',
    degree: 'B.Tech in Computer Science & Engineering',
    school: 'Pune, India',
    score: 'CGPA 8.9 / 10',
    note: 'Core computer science, AI/ML electives and a lot of late-night builds.',
    current: true,
  },
  {
    period: '2022 — 2024',
    degree: 'Senior Secondary · Science (PCM + CS)',
    school: 'CBSE · Class XII',
    score: '92.4%',
    note: 'Physics, Chemistry, Mathematics and Computer Science.',
    current: false,
  },
  {
    period: '2022',
    degree: 'Secondary School',
    school: 'CBSE · Class X',
    score: '94.2%',
    note: 'The place where my first line of code happened.',
    current: false,
  },
];

const semesters = [
  { label: 'Sem 1', value: 8.2 },
  { label: 'Sem 2', value: 8.5 },
  { label: 'Sem 3', value: 8.8 },
  { label: 'Sem 4', value: 9.0 },
  { label: 'Sem 5', value: 9.1 },
];

const coursework = [
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Operating Systems',
  'Computer Networks',
  'Machine Learning',
  'Object-Oriented Programming',
  'Software Engineering',
  'Discrete Mathematics',
  'Computer Architecture',
  'Theory of Computation',
];

const GPA_RADIUS = 58;
const GPA_CIRCUMFERENCE = 2 * Math.PI * GPA_RADIUS;
const GPA_PROGRESS = 8.9 / 10;

export default function Academics() {
  const reduce = useReducedMotion();

  return (
    <section id="academics" className="section section--alt">
      <div className="container">
        <SectionHeading
          index="02"
          label="Academics"
          title={
            <>
              The fundamentals,
              <br />
              <span className="text-lime">sharpened.</span>
            </>
          }
          lead="A strong computer science foundation, steady semester growth and coursework that I actually use when I build."
        />

        <div className="academics-grid">
          <div className="edu-timeline">
            {education.map((item, index) => {
              const Icon = index === 0 ? GraduationCap : index === 1 ? BookMarked : School;
              return (
                <Reveal className="edu-item" key={item.degree} delay={index * 0.08}>
                  <div className="edu-rail" aria-hidden="true">
                    <span className={item.current ? 'edu-dot edu-dot--current' : 'edu-dot'} />
                  </div>
                  <div className="edu-card">
                    <div className="edu-card-top">
                      <span className="edu-period mono">{item.period}</span>
                      {item.current ? <span className="edu-now">in progress</span> : null}
                    </div>
                    <div className="edu-title-row">
                      <span className="edu-icon">
                        <Icon size={20} />
                      </span>
                      <div>
                        <h3>{item.degree}</h3>
                        <p className="edu-school">{item.school}</p>
                      </div>
                    </div>
                    <p className="edu-note">{item.note}</p>
                    <span className="edu-score">{item.score}</span>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="academic-panel" delay={0.1}>
            <div className="academic-top">
              <div className="gpa-ring-wrap">
                <svg className="gpa-ring" viewBox="0 0 140 140" aria-hidden="true">
                  <circle className="gpa-ring-track" cx="70" cy="70" r={GPA_RADIUS} />
                  <motion.circle
                    className="gpa-ring-fill"
                    cx="70"
                    cy="70"
                    r={GPA_RADIUS}
                    strokeDasharray={GPA_CIRCUMFERENCE}
                    initial={reduce ? false : { strokeDashoffset: GPA_CIRCUMFERENCE }}
                    whileInView={{ strokeDashoffset: GPA_CIRCUMFERENCE * (1 - GPA_PROGRESS) }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <div className="gpa-ring-center">
                  <strong>8.9</strong>
                  <span className="mono">CGPA</span>
                </div>
              </div>
              <div className="academic-top-copy">
                <span className="info-label">Current standing</span>
                <h3>Consistent growth, semester after semester.</h3>
                <p>
                  From 8.2 in the first semester to 9.1 in the fifth. Still chasing better
                  fundamentals, not just better numbers.
                </p>
              </div>
            </div>

            <div className="academic-divider" />

            <div className="semester-block">
              <div className="semester-head">
                <span className="info-label">Semester trend</span>
                <span className="mono semester-scale">/ 10.0</span>
              </div>
              <div className="semester-chart">
                {semesters.map((semester, index) => (
                  <div className="semester" key={semester.label}>
                    <span className="sem-value mono">{semester.value.toFixed(1)}</span>
                    <div className="sem-track">
                      <motion.div
                        className="sem-fill"
                        initial={reduce ? false : { height: '0%' }}
                        whileInView={{ height: `${semester.value * 10}%` }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{
                          duration: 0.9,
                          delay: 0.12 + index * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                    <span className="sem-label mono">{semester.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="coursework-card" delay={0.1}>
          <div className="coursework-head">
            <span className="info-label">Core coursework</span>
            <h3>CS fundamentals I keep coming back to.</h3>
          </div>
          <div className="chip-list">
            {coursework.map((course) => (
              <span className="chip" key={course}>
                {course}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
