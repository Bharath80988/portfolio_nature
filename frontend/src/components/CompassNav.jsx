import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', icon: 'park' },
  { id: 'skills', label: 'Skills', icon: 'auto_awesome' },
  { id: 'experience', label: 'Experience', icon: 'apartment' },
  { id: 'education', label: 'Education', icon: 'school' },
  { id: 'projects', label: 'Projects', icon: 'deployed_code' },
  { id: 'craft', label: 'Architecture', icon: 'architecture' },
];

export default function CompassNav({
  activeId,
  onJump,
  motionPaused,
  onToggleMotion,
  calmActive,
  onToggleCalm,
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-light-surface/85 backdrop-blur-xl border-b border-light-outline-variant/60">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
          {/* Editorial Monogram Crest */}
          <button
            type="button"
            onClick={() => onJump('hero')}
            className="inline-flex items-center gap-gutter-sm group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-full pr-2"
          >
            <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary ring-2 ring-light-secondary/30 ring-offset-2 ring-offset-light-surface flex items-center justify-center font-display text-title-lg font-bold transition-transform duration-state-change group-hover:scale-105">
              B
            </span>
            <div className="flex flex-col items-start text-left">
              <span className="font-headline text-title-lg text-light-on-surface leading-none tracking-tight">
                Bharath D.
              </span>
              <span className="font-mono text-[10px] text-light-secondary tracking-widest uppercase mt-0.5">
                Rose Meadow &apos;26
              </span>
            </div>
          </button>

          {/* Segmented Sliding-Pill Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-0.5 p-1 rounded-full bg-light-surface-container-low/80 border border-light-outline-variant/70"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onJump(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className="relative inline-flex items-center gap-1.5 font-label text-label-md px-3.5 py-1.5 rounded-full transition-colors duration-state-change"
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-light-primary shadow-sm"
                    />
                  )}
                  <span
                    className={`material-symbols-outlined text-[16px] relative z-10 ${
                      active ? 'text-light-on-primary' : 'text-light-primary'
                    }`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span
                    className={`relative z-10 ${
                      active ? 'text-light-on-primary font-semibold' : 'text-light-on-surface'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-gutter-xs">
            <Link
              to="/studio"
              title="Python SLM Studio"
              aria-label="Open Python SLM Studio"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-md hover:border-light-primary hover:text-light-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                model_training
              </span>
              <span>Studio</span>
            </Link>

            <button
              type="button"
              aria-label={calmActive ? 'Mute calm meadow soundscape' : 'Play calm meadow soundscape'}
              aria-pressed={calmActive}
              onClick={onToggleCalm}
              title={calmActive ? 'Calm Soundscape: On' : 'Calm Soundscape: Off'}
              className={`relative inline-flex items-center gap-1.5 px-3 h-9 rounded-full border font-label text-label-sm transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                calmActive
                  ? 'bg-light-primary/15 border-light-primary text-light-primary'
                  : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:border-light-primary'
              }`}
            >
              {calmActive && (
                <span
                  aria-hidden="true"
                  className="animate-calm-breathe w-2 h-2 rounded-full bg-light-primary"
                />
              )}
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                {calmActive ? 'volume_up' : 'spa'}
              </span>
              <span className="hidden xl:inline">{calmActive ? 'Calm On' : 'Calm'}</span>
            </button>

            <button
              type="button"
              aria-label={motionPaused ? 'Resume ambient meadow animation' : 'Pause ambient meadow animation'}
              aria-pressed={motionPaused}
              onClick={onToggleMotion}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant transition-colors duration-state-change hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                {motionPaused ? 'pause' : 'air'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onJump('contact')}
              className="pressable inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md hover:bg-light-on-secondary-container shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                local_florist
              </span>
              <span>Connect</span>
            </button>
          </div>
        </div>

        {/* Live Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="h-[2px] w-full bg-gradient-to-r from-light-primary via-light-secondary to-light-tertiary-container"
        />
      </header>

      {/* Mobile Bottom Dock */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-3 left-3 right-3 z-40 rounded-full bg-light-surface/95 backdrop-blur-xl border border-light-outline-variant px-2 py-1.5 flex items-center justify-around shadow-lg"
      >
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onJump(item.id)}
              className={`relative inline-flex items-center gap-1 font-label text-[11px] px-2.5 py-1 rounded-full transition-colors ${
                active ? 'bg-light-primary text-light-on-primary font-semibold' : 'text-light-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
