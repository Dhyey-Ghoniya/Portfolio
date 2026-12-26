import { BookOpen, Compass, Palette, Sparkles } from 'lucide-react';
import { profile } from '../data';
import { Reveal, SectionHeading } from './ui';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              Engineer by degree.
              <br />
              <span className="text-lime">Builder by default.</span>
            </>
          }
        />

        <div className="about-grid">
          <Reveal className="about-copy">
            <p className="about-lead">{profile.bio}</p>
            <p>
              I have built a MERN pizza ordering platform during my internship at Oasis Infobyte,
              Ace the Interview AI, an AI mock interview platform, TripPilot AI, an AI travel
              copilot, TrimTech, a salon management system, and a human following robot built with
              Arduino. Each project taught me something new about shipping real software.
            </p>
            <p>
              When I am not in class or pushing commits, you will find me at a CHARUSAT AIML event,
              helping with an NSS drive now and then, or picking up a new tool for the next build.
            </p>

            <blockquote className="about-quote">
              <Sparkles size={18} />
              <p>Good code works. Great code makes people feel understood.</p>
            </blockquote>
          </Reveal>

          <div className="about-bento">
            <Reveal className="info-card info-card--lime" delay={0.05}>
              <div className="info-card-head">
                <span className="info-label">Featured build</span>
                <span className="info-icon">
                  <Compass size={18} />
                </span>
              </div>
              <h3>TripPilot AI</h3>
              <p>
                An AI travel copilot that turns one prompt into a full trip plan with map routes,
                weather, budgets and group sharing.
              </p>
              <div className="info-tags">
                <span>React</span>
                <span>Node.js</span>
                <span>MongoDB</span>
              </div>
            </Reveal>

            <Reveal className="info-card" delay={0.1}>
              <div className="info-card-head">
                <span className="info-label">Learning</span>
                <span className="info-icon">
                  <BookOpen size={18} />
                </span>
              </div>
              <h3>Cloud &amp; deploy</h3>
              <p>Shipping full-stack apps with Vercel, Render and Docker, from first build to live URL.</p>
            </Reveal>

            <Reveal className="info-card" delay={0.15}>
              <div className="info-card-head">
                <span className="info-label">Off-screen</span>
                <span className="info-icon">
                  <Palette size={18} />
                </span>
              </div>
              <h3>Events &amp; community</h3>
              <p>AIML events at CHARUSAT, NSS drives now and then, and time with friends.</p>
            </Reveal>

            <Reveal className="info-card info-card--terminal" delay={0.2}>
              <div className="mini-terminal-bar">
                <span className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="mono">philosophy.sh</span>
              </div>
              <p className="mini-terminal-code">
                <span className="c-key">while</span> <span className="c-punc">(</span>
                <span className="c-var">curious</span>
                <span className="c-punc">)</span> <span className="c-punc">{'{'}</span>
                {'\n  '}
                <span className="c-fn">build</span>
                <span className="c-punc">();</span>
                {'\n  '}
                <span className="c-fn">share</span>
                <span className="c-punc">();</span>
                {'\n  '}
                <span className="c-fn">learn</span>
                <span className="c-punc">();</span>
                {'\n'}
                <span className="c-punc">{'}'}</span>
                <span className="terminal-cursor" />
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
