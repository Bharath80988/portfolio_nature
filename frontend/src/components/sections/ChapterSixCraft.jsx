import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BotanicalCorner } from '../BotanicalDecor';

const PILLARS = [
  {
    id: 'api',
    tab: 'API Contracts',
    title: 'Deterministic REST Boundaries',
    detail:
      'Every endpoint separates schema validation, business logic, and error serialization—verified with unit suites and Postman collections.',
    nodes: ['Client Request', 'Schema Validation', 'Domain Service', 'MySQL / MongoDB'],
  },
  {
    id: 'realtime',
    tab: 'Real-Time LiveKit',
    title: 'Low-Latency Audio, Video & Chat',
    detail:
      'Integrated LiveKit rooms on Ziloy as a Twilio alternative, pairing token-gated rooms with real-time chat.',
    nodes: ['Auth Token', 'Django API', 'LiveKit SFU', 'Audio / Video / Chat'],
  },
  {
    id: 'telemetry',
    tab: 'Telemetry & ML',
    title: 'Predictive Fault & Grid Pipelines',
    detail:
      'Streams automotive and energy telemetry into anomaly classifiers and 12-hour forecasting models with clean REST outputs.',
    nodes: ['Sensor Stream', 'Feature Pipeline', 'Forecast Engine', 'Alert API'],
  },
  {
    id: 'docker',
    tab: 'Docker & Deploy',
    title: 'Multi-Stage Containerized Delivery',
    detail:
      'Packages the React + Vite frontend and Django + Gunicorn + WhiteNoise backend into a single reproducible Docker image with persistent volumes.',
    nodes: ['Node 22 Build', 'Python 3.12 Slim', 'Gunicorn + WhiteNoise', 'Compose Volume'],
  },
];

export default function ChapterSixCraft({ onOpenGuide }) {
  const [activeId, setActiveId] = useState('api');
  const active = PILLARS.find((p) => p.id === activeId) || PILLARS[0];

  return (
    <section
      id="craft"
      className="relative overflow-hidden py-section px-gutter-lg md:px-page-margin max-w-7xl mx-auto"
    >
      <BotanicalCorner side="right" className="bottom-2 opacity-25" />
      <div className="relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="flex flex-wrap items-end justify-between gap-gutter-md mb-gutter-xl"
      >
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-secondary-container tracking-wider">
            ARCHITECTURE • SYSTEM DESIGN &amp; DOCKER
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            How I Architect Systems
          </h2>
        </div>

        <motion.button
          type="button"
          onClick={onOpenGuide}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-gutter-sm px-5 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-primary text-light-primary hover:bg-light-primary hover:text-light-on-primary font-label text-label-md shadow-sm transition-colors"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            forum
          </span>
          <span>Ask Studio Guide</span>
        </motion.button>
      </motion.div>

      <div className="bg-light-surface-container-lowest/95 border border-light-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg shadow-sm">
        <div className="flex flex-wrap gap-gutter-sm border-b border-light-outline-variant/70 pb-gutter-md">
          {PILLARS.map((p) => {
            const isCurrent = p.id === activeId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveId(p.id)}
                className="relative px-4 py-2 rounded-full font-label text-label-md"
              >
                {isCurrent && (
                  <motion.span
                    layoutId="craft-tab-pill"
                    transition={{ type: 'spring', bounce: 0.18, duration: 0.42 }}
                    className="absolute inset-0 rounded-full bg-light-primary"
                  />
                )}
                <span
                  className={`relative z-10 ${
                    isCurrent ? 'text-light-on-primary font-semibold' : 'text-light-on-surface'
                  }`}
                >
                  {p.tab}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
          >
            <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-headline-md text-light-on-surface">{active.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                {active.detail}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
              {active.nodes.map((node, i) => (
                <motion.div
                  key={node}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.28 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="p-gutter-md rounded-md bg-light-surface-container-low/80 border border-light-outline-variant hover:border-light-secondary transition-colors flex flex-col justify-between gap-gutter-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-label-sm text-light-secondary">0{i + 1}</span>
                    <span className="w-2 h-2 rounded-full bg-light-primary" />
                  </div>
                  <span className="font-title text-label-lg text-light-on-surface font-semibold">
                    {node}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      </div>
    </section>
  );
}
