import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BotanicalCorner } from '../BotanicalDecor';

export default function ProjectsSection({ projects = [] }) {
  const [selectedSlug, setSelectedSlug] = useState(projects[0]?.slug || 'predictive-maintenance');
  const active = projects.find((p) => p.slug === selectedSlug) || projects[0];

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-section px-gutter-lg md:px-page-margin max-w-7xl mx-auto"
    >
      <BotanicalCorner side="left" className="top-8" />

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-gutter-xs mb-gutter-xl"
        >
          <span className="font-label text-label-sm text-light-on-secondary-container tracking-wider">
            PROJECTS • SELECTED SYSTEMS
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Selected Systems
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md mb-gutter-lg">
          {projects.map((p, idx) => {
            const isSelected = active?.slug === p.slug;
            return (
              <motion.button
                key={p.slug}
                type="button"
                onClick={() => setSelectedSlug(p.slug)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className={`transform-gpu relative text-left p-gutter-md rounded-xl border transition-colors ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary border-light-primary shadow-sm'
                    : 'bg-light-surface-container-lowest/95 text-light-on-surface border-light-outline-variant hover:border-light-secondary'
                }`}
              >
                <span
                  className={`font-mono text-label-sm ${
                    isSelected ? 'text-light-on-primary-container' : 'text-light-secondary'
                  }`}
                >
                  {p.code}
                </span>
                <h3 className="font-headline text-title-lg mt-1">{p.title}</h3>
              </motion.button>
            );
          })}
        </div>

        {active && (
          <AnimatePresence mode="wait">
            <motion.article
              key={active.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="bg-light-surface-container-lowest/95 backdrop-blur-sm border border-light-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-gutter-md border-b border-light-outline-variant/70 pb-gutter-md">
                <div>
                  <span className="font-label text-label-sm text-light-secondary tracking-wider">
                    {active.category}
                  </span>
                  <h3 className="font-headline text-headline-lg text-light-on-surface mt-1">
                    {active.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-1 max-w-2xl">
                    {active.short_summary}
                  </p>
                </div>
                {active.github_url && !active.github_url.startsWith('#') && (
                  <motion.a
                    href={active.github_url}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md hover:bg-light-on-secondary-container"
                  >
                    <span>GitHub</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      arrow_outward
                    </span>
                  </motion.a>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                {[
                  { label: 'PROBLEM', color: 'text-light-secondary', text: active.problem },
                  { label: 'SOLUTION', color: 'text-light-primary', text: active.what_i_built },
                  { label: 'DECISIONS', color: 'text-light-tertiary', text: active.key_decisions },
                ].map((block) => (
                  <motion.div
                    key={block.label}
                    whileHover={{ y: -2 }}
                    className="p-gutter-md rounded-md bg-light-surface-container-low/75 border border-light-outline-variant"
                  >
                    <span className={`font-mono text-label-sm ${block.color}`}>{block.label}</span>
                    <p className="font-body text-body-md text-light-on-surface mt-1.5 leading-relaxed">
                      {block.text}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {(active.tech_tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1 rounded-full bg-light-surface-variant/65 border border-light-outline-variant text-light-primary font-mono text-label-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
