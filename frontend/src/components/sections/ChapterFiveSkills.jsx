import { motion } from 'motion/react';
import { BotanicalCorner } from '../BotanicalDecor';

const SKILL_GROUPS = [
  { label: 'Languages', icon: 'code', items: ['Java', 'Python', 'JavaScript'] },
  { label: 'Frontend', icon: 'web', items: ['React.js', 'Tailwind CSS'] },
  { label: 'Backend', icon: 'dns', items: ['Django', 'REST Framework', 'Spring Boot', 'Express.js'] },
  { label: 'Databases', icon: 'database', items: ['MySQL', 'MongoDB'] },
  {
    label: 'DevOps & Docker',
    icon: 'deployed_code',
    items: ['Docker', 'Docker Compose', 'AWS', 'GitHub Actions', 'Postman'],
  },
];

const HIGHLIGHTS = [
  { metric: '300+', label: 'LeetCode Solved', icon: 'terminal' },
  { metric: '1,000+', label: 'Skillrack Challenges', icon: 'military_tech' },
  { metric: 'REST + SFU', label: 'Django & LiveKit APIs', icon: 'hub' },
  { metric: 'Docker', label: 'Multi-Stage Containers', icon: 'layers' },
];

const GRID_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ChapterFiveSkills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden py-section px-gutter-lg md:px-page-margin max-w-7xl mx-auto"
    >
      <BotanicalCorner side="right" className="top-4" />
      <BotanicalCorner side="left" variant="leaf" className="bottom-0 opacity-20" />

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-gutter-xs mb-gutter-xl"
        >
          <span className="font-label text-label-sm text-light-on-secondary-container tracking-wider">
            CORE STACK • TOOLS &amp; CONTAINERS
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Skills &amp; Craft
          </h2>
        </motion.div>

        <motion.div
          variants={GRID_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md mb-gutter-lg"
        >
          {SKILL_GROUPS.map((group) => (
            <motion.div
              key={group.label}
              variants={CARD_VARIANTS}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="transform-gpu p-gutter-lg rounded-xl bg-light-surface-container-lowest/95 backdrop-blur-sm border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change flex flex-col gap-gutter-md shadow-sm"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">
                  {group.icon}
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">{group.label}</h3>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant/80 font-label text-label-md text-light-on-surface"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Engineering Highlights Strip */}
        <motion.div
          variants={GRID_VARIANTS}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md"
        >
          {HIGHLIGHTS.map((h) => (
            <motion.div
              key={h.label}
              variants={CARD_VARIANTS}
              whileHover={{ y: -2 }}
              className="transform-gpu px-gutter-md py-3.5 rounded-xl bg-light-surface-container-low/80 border border-light-outline-variant/80 flex items-center gap-gutter-md"
            >
              <span className="w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center text-light-primary shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {h.icon}
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-headline text-title-lg text-light-on-surface leading-tight">
                  {h.metric}
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant">{h.label}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
