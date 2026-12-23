import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { heroStats, profile } from '../data';
import { Counter, Magnetic } from './ui';

const EASE = [0.16, 1, 0.3, 1] as const;

const lineVariants = {
  hidden: { y: '112%' },
  show: (index: number) => ({
    y: '0%',
    transition: { duration: 0.95, delay: 0.08 + index * 0.09, ease: EASE },
  }),
};

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const visualY = useTransform(scrollY, [0, 800], [0, 70]);
  const glowY = useTransform(scrollY, [0, 800], [0, -60]);

  return (
    <section className="hero" id="home">
      <div className="hero-inner container">
        <div className="hero-copy">
          <motion.div
            className="availability"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <span className="status-dot" />
            {profile.availability}
            <span className="availability-sep" />
            <span className="availability-degree">{profile.degree}</span>
          </motion.div>

          <h1 className="hero-title" aria-label="I build software that thinks and moves.">
            {['I build', 'software that'].map((line, index) => (
              <span className="hero-line" key={line} aria-hidden="true">
                <motion.span
                  className="hero-line-inner"
                  custom={index}
                  variants={lineVariants}
                  initial={reduce ? false : 'hidden'}
                  animate="show"
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="hero-line" aria-hidden="true">
              <motion.span
                className="hero-line-inner hero-line-last"
                custom={2}
                variants={lineVariants}
                initial={reduce ? false : 'hidden'}
                animate="show"
              >
                <span className="hero-thinks">thinks</span>
                <span className="hero-amp">&amp;</span>
                <span className="hero-outline">moves.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-intro"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48, ease: EASE }}
          >
            Hi, I&apos;m <strong>{profile.shortName}</strong> — a B.Tech CSE student who builds
            full-stack web and AI-powered applications from real-world requirements. I like clean
            interfaces, hard problems and shipping things that work.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.58, ease: EASE }}
          >
            <Magnetic>
              <a href="#projects" className="btn btn-primary">
                Explore my work
                <ArrowDown size={17} />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resume}
                download="Dhyey_Ghoniya_Resume.pdf"
                className="btn btn-ghost"
              >
                Download resume
                <Download size={17} />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn btn-ghost">
                Let&apos;s build something
                <ArrowUpRight size={17} />
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.7, ease: EASE }}
          >
            {heroStats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <span className="hero-stat-value">
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </span>
                <span className="hero-stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          style={reduce ? undefined : { y: visualY }}
          initial={reduce ? false : { opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: EASE }}
        >
          <motion.div
            className="hero-visual-glow"
            aria-hidden="true"
            style={reduce ? undefined : { y: glowY }}
          />
          <div className="hero-visual-ring" aria-hidden="true" />

          <motion.div
            className="code-window"
            animate={reduce ? undefined : { y: [0, -9, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="window-bar">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="window-title">~/portfolio/profile.ts</span>
              <span className="window-live">
                <span className="window-live-dot" />
                live
              </span>
            </div>

            <div className="code-body" aria-hidden="true">
              <div className="code-gutter">
                <span>1</span>
                <span>2</span>
                <span>3</span>
                <span>4</span>
                <span>5</span>
                <span>6</span>
                <span>7</span>
                <span>8</span>
              </div>
              <pre className="code-content">
                <code>
                  <span className="c-key">const</span> <span className="c-var">dhyey</span>{' '}
                  <span className="c-punc">=</span> <span className="c-punc">{'{'}</span>
                  {'\n'}
                  {'  '}
                  <span className="c-prop">name</span>
                  <span className="c-punc">:</span> <span className="c-str">&apos;Dhyey Ghoniya&apos;</span>
                  <span className="c-punc">,</span>
                  {'\n'}
                  {'  '}
                  <span className="c-prop">degree</span>
                  <span className="c-punc">:</span>{' '}
                  <span className="c-str">&apos;B.Tech CSE, 2028&apos;</span>
                  <span className="c-punc">,</span>
                  {'\n'}
                  {'  '}
                  <span className="c-prop">focus</span>
                  <span className="c-punc">:</span> <span className="c-punc">[</span>
                  <span className="c-str">&apos;full-stack&apos;</span>
                  <span className="c-punc">,</span>{' '}
                  <span className="c-str">&apos;AI/ML&apos;</span>
                  <span className="c-punc">]</span>
                  <span className="c-punc">,</span>
                  {'\n'}
                  {'  '}
                  <span className="c-prop">mindset</span>
                  <span className="c-punc">:</span>{' '}
                  <span className="c-str">&apos;ship, learn, repeat&apos;</span>
                  <span className="c-punc">,</span>
                  {'\n'}
                  {'  '}
                  <span className="c-prop">coffee</span>
                  <span className="c-punc">:</span> <span className="c-num">Infinity</span>
                  <span className="c-punc">,</span>
                  {'\n'}
                  <span className="c-punc">{'}'}</span>
                  <span className="c-punc">;</span>
                </code>
              </pre>
            </div>

            <div className="terminal-bar" aria-hidden="true">
              <span className="terminal-prompt">➜</span>
              <span className="terminal-cmd">npm run build</span>
              <span className="terminal-ok">✓ built in 1.2s</span>
              <span className="terminal-cursor" />
            </div>
          </motion.div>

          <motion.div
            className="float-card float-card--status"
            animate={reduce ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          >
            <span className="float-icon float-icon--lime">
              <span className="pulse-core" />
            </span>
            <div>
              <span className="float-label">Currently building</span>
              <strong>TrimTech</strong>
            </div>
          </motion.div>

          <motion.div
            className="float-card float-card--loc"
            animate={reduce ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
          >
            <span className="float-icon">
              <MapPin size={16} />
            </span>
            <div>
              <span className="float-label">Based in</span>
              <strong>{profile.location}</strong>
            </div>
          </motion.div>

          <div className="hero-chip hero-chip--one" aria-hidden="true">
            TS
          </div>
          <div className="hero-chip hero-chip--two" aria-hidden="true">
            Py
          </div>
          <div className="hero-chip hero-chip--three" aria-hidden="true">
            AI
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero-scroll"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.7 }}
        aria-label="Scroll to about section"
      >
        <span className="hero-scroll-mouse">
          <span className="hero-scroll-wheel" />
        </span>
        <span className="mono">scroll to explore</span>
      </motion.a>
    </section>
  );
}
