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
              My sweet spot is where design meets engineering: interfaces that feel obvious, APIs
              that stay simple and AI features that solve a real problem instead of chasing a
              trend. I have built everything from campus tools to computer vision demos, and each
              project taught me something new about shipping.
            </p>
            <p>
              When I am not in class or pushing commits, you will find me solving DSA problems,
              redesigning apps that already work fine, or explaining recursion to a friend for the
              third time.
            </p>

            <blockquote className="about-quote">
              <Sparkles size={18} />
              <p>Good code works. Great code makes people feel understood.</p>
            </blockquote>
          </Reveal>

          <div className="about-bento">
            <Reveal className="info-card info-card--lime" delay={0.05}>
              <div className="info-card-head">
                <span className="info-label">Currently</span>
                <span className="info-icon">
                  <Compass size={18} />
                </span>
              </div>
              <h3>Building NeuroNotes 2.0</h3>
              <p>
                An AI study copilot that turns passive reading into active recall, with better
                summaries and smarter revision queues.
              </p>
              <div className="info-tags">
                <span>Next.js</span>
                <span>RAG</span>
                <span>Postgres</span>
              </div>
            </Reveal>

            <Reveal className="info-card" delay={0.1}>
              <div className="info-card-head">
                <span className="info-label">Learning</span>
                <span className="info-icon">
                  <BookOpen size={18} />
                </span>
              </div>
              <h3>Systems &amp; scale</h3>
              <p>System design, distributed systems and cleaner backend patterns.</p>
            </Reveal>

            <Reveal className="info-card" delay={0.15}>
              <div className="info-card-head">
                <span className="info-label">Off-screen</span>
                <span className="info-icon">
                  <Palette size={18} />
                </span>
              </div>
              <h3>Design &amp; football</h3>
              <p>Sketching interfaces, lo-fi playlists and Sunday five-a-side.</p>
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
