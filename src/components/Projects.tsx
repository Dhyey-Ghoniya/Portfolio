import { useEffect, useState } from 'react';
import { AnimatePresence, motion, type MotionStyle } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, X } from 'lucide-react';
import {
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from '../data';
import { Reveal, SectionHeading } from './ui';
import ProjectVisual from './ProjectVisual';

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [selected, setSelected] = useState<Project | null>(null);

  const visibleProjects =
    filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selected]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          index="03"
          label="Projects"
          title={
            <>
              Ideas, built into
              <br />
              <span className="text-lime">real products.</span>
            </>
          }
          lead="A mix of AI experiments, full-stack builds and interfaces I could not stop tweaking. Open any card to read the story behind it."
        />

        <Reveal className="project-filter-row">
          <div className="project-filters" role="tablist" aria-label="Filter projects by category">
            {projectFilters.map((item) => {
              const count =
                item === 'All'
                  ? projects.length
                  : projects.filter((project) => project.category === item).length;
              const isActive = filter === item;

              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={isActive ? 'filter-btn is-active' : 'filter-btn'}
                  onClick={() => setFilter(item)}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="filter-pill"
                      className="filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  <span className="filter-text">{item === 'All' ? 'All work' : item}</span>
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>
          <span className="project-count mono">
            showing {String(visibleProjects.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
        </Reveal>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                className="project-card"
                style={{ '--accent': project.accent } as unknown as MotionStyle}
                role="button"
                tabIndex={0}
                aria-label={`Open case study for ${project.title}`}
                onClick={() => setSelected(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelected(project);
                  }
                }}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <div className="project-visual">
                  <ProjectVisual project={project} />
                  <span className="project-number mono">{project.number}</span>
                  <div className="project-hover">
                    <span>View case study</span>
                    <span className="project-hover-arrow">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
                <div className="project-body">
                  <div className="project-topline">
                    <span className="project-category">{project.category}</span>
                    <span className="project-year mono">{project.year}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.tagline}</p>
                  <div className="project-foot">
                    <div className="project-stack">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                      {project.stack.length > 3 ? (
                        <span>+{project.stack.length - 3}</span>
                      ) : null}
                    </div>
                    <span className="project-open" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected ? (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              style={{ '--accent': selected.accent } as unknown as MotionStyle}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.4, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
              >
                <X size={20} />
              </button>

              <div className="modal-visual">
                <ProjectVisual project={selected} />
              </div>

              <div className="modal-content">
                <div className="project-topline">
                  <span className="project-category">{selected.category}</span>
                  <span className="project-year mono">
                    Case study {selected.number} · {selected.year}
                  </span>
                </div>
                <h3 id="project-modal-title">{selected.title}</h3>
                <p className="modal-tagline">{selected.tagline}</p>

                <div className="modal-metrics">
                  {selected.metrics.map((metric) => (
                    <div key={metric.label}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>

                <div className="modal-block">
                  <h4>
                    <span className="mono">01</span> The problem
                  </h4>
                  <p>{selected.problem}</p>
                </div>
                <div className="modal-block">
                  <h4>
                    <span className="mono">02</span> My approach
                  </h4>
                  <p>{selected.approach}</p>
                </div>
                <div className="modal-block">
                  <h4>
                    <span className="mono">03</span> What makes it interesting
                  </h4>
                  <ul>
                    {selected.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>

                <div className="chip-list modal-stack">
                  {selected.stack.map((tech) => (
                    <span className="chip chip--skill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                {selected.links.repo || selected.links.live ? (
                  <div className="modal-actions">
                    {selected.links.repo ? (
                      <a href={selected.links.repo} target="_blank" rel="noreferrer" className="btn btn-primary">
                        <Code2 size={17} />
                        View on GitHub
                      </a>
                    ) : null}
                    {selected.links.live ? (
                      <a href={selected.links.live} target="_blank" rel="noreferrer" className="btn btn-ghost">
                        Live demo
                        <ExternalLink size={16} />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
