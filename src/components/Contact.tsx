import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { profile } from '../data';
import { Magnetic, Reveal } from './ui';

type CopyState = 'idle' | 'copied' | 'failed';

export default function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const timeoutRef = useRef<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }

    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setCopyState('idle'), 2200);
  }

  const copyLabel =
    copyState === 'copied' ? 'Email copied' : copyState === 'failed' ? 'Copy failed' : profile.email;

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <Reveal>
          <div className="contact-card">
            <div className="contact-glow" aria-hidden="true" />

            <div className="contact-copy">
              <p className="eyebrow">
                <span>06</span>
                Contact
              </p>
              <h2>
                Got an idea?
                <br />
                <span className="text-lime">Let&apos;s make it real.</span>
              </h2>
              <p className="contact-lead">
                I&apos;m open to SDE internships and collaborative builds. Tell me what you are
                working on — I usually reply within a day.
              </p>

              <div className="contact-actions">
                <Magnetic>
                  <a href={`mailto:${profile.email}`} className="btn btn-primary">
                    <Mail size={17} />
                    Say hello
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href={profile.resume}
                    download="Dhyey_Ghoniya_Resume.pdf"
                    className="btn btn-ghost"
                  >
                    <Download size={16} />
                    Resume
                  </a>
                </Magnetic>
                <Magnetic>
                  <button type="button" className="btn btn-ghost" onClick={handleCopy}>
                    {copyState === 'copied' ? <Check size={17} /> : <Copy size={16} />}
                    {copyLabel}
                  </button>
                </Magnetic>
              </div>
              <p className="copy-status mono" role="status" aria-live="polite">
                {copyState === 'copied'
                  ? '✓ copied to clipboard'
                  : copyState === 'failed'
                    ? 'clipboard unavailable — select the email above'
                    : '\u00A0'}
              </p>

              <div className="contact-socials">
                {profile.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="social-link"
                  >
                    {social.label}
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-badge-wrap" aria-hidden="true">
              <motion.div
                className="contact-badge"
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              >
                <svg viewBox="0 0 160 160">
                  <defs>
                    <path
                      id="contact-circle"
                      d="M80,80 m-60,0 a60,60 0 1,1 120,0 a60,60 0 1,1 -120,0"
                    />
                  </defs>
                  <text>
                    <textPath
                      href="#contact-circle"
                      startOffset="0"
                      textLength="372"
                      lengthAdjust="spacing"
                    >
                      OPEN TO OPPORTUNITIES • LET&apos;S BUILD SOMETHING •
                    </textPath>
                  </text>
                </svg>
              </motion.div>
              <div className="contact-badge-center">
                <ArrowUpRight size={34} />
              </div>
            </div>
          </div>
        </Reveal>

        <footer className="footer">
          <p>
            © {new Date().getFullYear()} {profile.name}. Designed and built from scratch.
          </p>
          <p className="footer-meta mono">React · TypeScript · Framer Motion</p>
          <a href="#home" className="to-top">
            Back to top
            <ArrowUp size={15} />
          </a>
        </footer>
      </div>
    </section>
  );
}
