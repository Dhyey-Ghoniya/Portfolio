import { useCallback, useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Academics from './components/Academics';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Journey from './components/Journey';
import Contact from './components/Contact';
import { Marquee } from './components/ui';
import { marqueeItems, profile } from './data';

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 450, damping: 38, mass: 0.35 });
  const ringY = useSpring(y, { stiffness: 450, damping: 38, mass: 0.35 });
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const handleMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target as Element | null;
      setHovered(
        Boolean(target?.closest('a, button, [role="button"], input, textarea, [data-cursor]')),
      );
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [x, y]);

  return (
    <div className={`cursor-layer ${visible ? 'is-visible' : ''}`} aria-hidden="true">
      <motion.div className="cursor-dot" style={{ x, y }} />
      <motion.div
        className={hovered ? 'cursor-ring is-hovered' : 'cursor-ring'}
        style={{ x: ringX, y: ringY }}
      />
    </div>
  );
}

function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    let timeout = 0;
    const start = performance.now();
    const duration = 1050;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setCount(Math.round(progress * 100));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        timeout = window.setTimeout(onDone, 220);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [onDone]);

  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="loader-top">
        <span className="loader-logo">
          {profile.initials}
          <span>.</span>
        </span>
        <span className="loader-tag mono">portfolio / 2026</span>
      </div>

      <div className="loader-center">
        <p className="loader-kicker mono">{profile.role}</p>
        <p className="loader-name">{profile.name}</p>
      </div>

      <div className="loader-bottom">
        <div className="loader-bar">
          <motion.span style={{ scaleX: count / 100 }} />
        </div>
        <span className="loader-count mono">{String(count).padStart(3, '0')}</span>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(
    () =>
      typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const finishLoading = useCallback(() => setLoading(false), []);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
    restDelta: 0.001,
  });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!loading) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [loading]);

  return (
    <>
      <Cursor />

      <motion.div
        className="scroll-progress"
        style={{ scaleX: reduce ? 1 : progressScale }}
        aria-hidden="true"
      />

      <div className="ambient" aria-hidden="true">
        <div className="grid-bg" />
        <div className="orb orb--lime" />
        <div className="orb orb--sky" />
        <div className="orb orb--violet" />
      </div>

      <AnimatePresence>{loading ? <Loader key="loader" onDone={finishLoading} /> : null}</AnimatePresence>

      <Nav />

      <main>
        <Hero />
        <Marquee items={marqueeItems} />
        <About />
        <Academics />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
    </>
  );
}
