import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { Reveal, SectionHeading } from './ui';

const education = [
  {
    period: 'Expected 2028',
    degree: 'B.Tech in Computer Science & Engineering',
    school: 'CSPIT, CHARUSAT University',
    score: 'CGPA 7.61 / 10',
    note: 'Core computer science with hands-on work in full-stack web development, AI and data.',
    current: true,
  },
];

const coursework = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Database Management Systems',
  'Computer Networks',
  'Machine Learning',
  'Data Analysis',
];

const GPA_RADIUS = 58;
const GPA_CIRCUMFERENCE = 2 * Math.PI * GPA_RADIUS;
const GPA_PROGRESS = 7.61 / 10;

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
          lead="A computer science foundation at CSPIT, CHARUSAT University, backed by full-stack and AI projects built alongside coursework."
        />

        <div className="academics-grid">
          <div className="edu-timeline">
            {education.map((item, index) => (
              <Reveal className="edu-item" key={item.degree} delay={index * 0.08}>
                <div className="edu-rail" aria-hidden="true">
                  <span className="edu-dot edu-dot--current" />
                </div>
                <div className="edu-card">
                  <div className="edu-card-top">
                    <span className="edu-period mono">{item.period}</span>
                    <span className="edu-now">in progress</span>
                  </div>
                  <div className="edu-title-row">
                    <span className="edu-icon">
                      <GraduationCap size={20} />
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
            ))}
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
                  <strong>7.61</strong>
                  <span className="mono">CGPA</span>
                </div>
              </div>
              <div className="academic-top-copy">
                <span className="info-label">Current standing</span>
                <h3>Strong fundamentals, applied in real projects.</h3>
                <p>
                  CGPA 7.61 out of 10 at CSPIT, CHARUSAT University, with a focus on data
                  structures, databases, computer networks and machine learning.
                </p>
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
