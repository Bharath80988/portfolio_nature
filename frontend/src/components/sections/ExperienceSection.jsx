import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BotanicalCorner } from '../BotanicalDecor';

export default function ExperienceSection({ experiences = [] }) {
  const items = experiences.filter((e) => !e.is_placeholder);
  const [idx, setIdx] = useState(0);
  const active = items[idx] || items[0];

  return (
    <section
      id="experience"
      className="relative overflow-hidden py-section px-gutter-lg md:px-page-margin max-w-7xl mx-auto"
    >
      <BotanicalCorner side="left" className="top-6" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Animated IT Park Scene with Rose Meadow warm wash */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-low shadow-sm"
        >
          <motion.img
            src="/images/it-park.jpg"
            alt="Research and Innovation IT Park Campus"
            animate={{ scale: [1, 1.045, 1], x: [0, -6, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full aspect-video object-cover"
          />
          <motion.div
            animate={{ opacity: [0.12, 0.3, 0.12] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(120deg, rgba(172,48,62,0.22) 0%, rgba(255,248,242,0.08) 55%, rgba(43,94,44,0.22) 100%)',
            }}
          />
          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface/90 backdrop-blur-sm border border-light-outline-variant font-label text-label-sm text-light-on-surface">
            <span className="material-symbols-outlined text-body-md text-light-secondary" aria-hidden="true">
              apartment
            </span>
            <span>Engineering &amp; Internship Timeline</span>
          </div>
        </motion.div>

        {/* Editorial Experience Details */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-secondary-container tracking-wider">
              EXPERIENCE • PRODUCTION SYSTEMS
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Where I&apos;ve Worked
            </h2>
          </div>

          <div className="flex flex-wrap gap-gutter-sm">
            {items.map((item, i) => {
              const selected = i === idx;
              return (
                <button
                  key={item.id || item.company}
                  type="button"
                  onClick={() => setIdx(i)}
                  className="relative px-4 py-1.5 rounded-full font-label text-label-md border border-light-outline-variant"
                >
                  {selected && (
                    <motion.span
                      layoutId="exp-company-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-light-primary"
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      selected ? 'text-light-on-primary font-semibold' : 'text-light-on-surface'
                    }`}
                  >
                    {item.company}
                  </span>
                </button>
              );
            })}
          </div>

          {active && (
            <AnimatePresence mode="wait">
              <motion.article
                key={active.company}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant border-l-4 border-l-light-secondary shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-label-sm text-light-secondary px-3 py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant">
                    {active.period}
                  </span>
                </div>

                <h3 className="font-headline text-headline-md text-light-on-surface">
                  {active.role} — {active.company}
                </h3>

                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  {active.responsibilities}
                </p>

                {active.key_learning && (
                  <p className="font-body text-body-md text-light-on-surface leading-relaxed bg-light-surface-container-low/70 p-gutter-md rounded-md border border-light-outline-variant/60">
                    {active.key_learning}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  {(active.tech_tags || []).map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-light-surface-variant/60 text-light-primary font-mono text-label-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            </AnimatePresence>
          )}
        </motion.div>
      </div>
    </section>
  );
}
