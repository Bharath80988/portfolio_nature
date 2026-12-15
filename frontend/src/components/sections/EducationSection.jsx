import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import CampusMotifSvg from './CampusMotifSvg';
import { BotanicalCorner } from '../BotanicalDecor';

export default function EducationSection({ education, certifications = [] }) {
  const [filter, setFilter] = useState('all');

  const showCollege = filter === 'all' || filter === 'college';
  const showSchool = filter === 'all' || filter === 'school';

  return (
    <section
      id="education"
      className="relative overflow-hidden py-section px-gutter-lg md:px-page-margin max-w-7xl mx-auto"
    >
      <BotanicalCorner side="right" className="top-4" />
      <div className="relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl"
      >
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-secondary-container tracking-wider">
            ACADEMIC ROOTS • COLLEGE FIRST, SCHOOL SECOND
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Education
          </h2>
        </div>

        <div className="flex items-center gap-gutter-xs">
          {[
            { id: 'all', label: 'Both' },
            { id: 'college', label: 'College' },
            { id: 'school', label: 'School' },
          ].map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className="relative px-4 py-1.5 rounded-full font-label text-label-md border border-light-outline-variant"
              >
                {active && (
                  <motion.span
                    layoutId="edu-filter-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-light-primary"
                  />
                )}
                <span
                  className={`relative z-10 ${
                    active ? 'text-light-on-primary font-semibold' : 'text-light-on-surface'
                  }`}
                >
                  {btn.label}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        layout
        className={`grid grid-cols-1 ${
          filter === 'all' ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl'
        } gap-gutter-xl items-stretch`}
      >
        <AnimatePresence mode="popLayout">
          {/* 1. College Card (First) */}
          {showCollege && (
            <motion.article
              key="college"
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="h-full rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div className="flex flex-col">
                <div className="relative overflow-hidden bg-light-surface-container-low h-60 group">
                  <CampusMotifSvg variant="college" />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-mono text-label-sm shadow-sm">
                      2022 – {education?.graduation_year || '2026'}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-light-surface/95 border border-light-outline-variant text-light-on-surface font-mono text-label-sm shadow-sm">
                      CGPA: {education?.cgpa || '8.24'}
                    </span>
                  </div>
                </div>

                <div className="p-gutter-lg flex flex-col gap-gutter-md">
                  <div>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      {education?.degree || 'B.Tech — Information Technology'}
                    </h3>
                    <p className="font-title text-body-md text-light-secondary font-medium mt-1">
                      {education?.institution || "St. Joseph's Institute of Technology, Chennai"}
                    </p>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                    Coursework: DSA, DBMS, Operating Systems, Computer Networks, OOP, Software Engineering.
                  </p>

                  {certifications.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-xs">
                      {certifications.map((c) => (
                        <div
                          key={c.id || c.title}
                          className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant"
                        >
                          <p className="font-title text-label-md text-light-on-surface font-semibold">
                            {c.title}
                          </p>
                          <p className="font-mono text-label-sm text-light-primary mt-1">{c.year}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          )}

          {/* 2. School Card (Second) */}
          {showSchool && (
            <motion.article
              key="school"
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="h-full rounded-xl bg-light-surface-container-lowest/95 border border-light-outline-variant overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div className="flex flex-col">
                <div className="relative overflow-hidden bg-light-surface-container-low h-60 group">
                  <img
                    src="/images/school-campus.jpg"
                    alt="Lakshmi Garden School walkway"
                    className="w-full h-full object-cover saturate-[0.88] contrast-[0.98] transition-transform duration-surface-enter group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at center, rgba(255,248,242,0.06) 45%, rgba(255,248,242,0.68) 100%)',
                    }}
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-light-secondary text-light-on-secondary font-mono text-label-sm shadow-sm">
                      2020 – 2022
                    </span>
                    <span className="px-3 py-1 rounded-full bg-light-surface/95 border border-light-outline-variant text-light-on-surface font-mono text-label-sm shadow-sm">
                      SSLC: 94.6% • HSC: 77.8%
                    </span>
                  </div>
                </div>

                <div className="p-gutter-lg flex flex-col gap-gutter-md">
                  <div>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      Lakshmi Garden School
                    </h3>
                    <p className="font-title text-body-md text-light-primary font-medium mt-1">
                      Higher Secondary • Mathematics &amp; Computer Science
                    </p>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                    Mathematics &amp; Computer Science stream, followed by 300+ LeetCode and 1,000+ Skillrack problems solved.
                  </p>

                  <div className="flex flex-wrap gap-2 pt-gutter-xs">
                    <span className="px-3 py-1 rounded-full bg-light-surface-variant/60 text-light-primary font-mono text-label-sm">
                      300+ LeetCode
                    </span>
                    <span className="px-3 py-1 rounded-full bg-light-surface-variant/60 text-light-primary font-mono text-label-sm">
                      1,000+ Skillrack
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </motion.div>
      </div>
    </section>
  );
}
