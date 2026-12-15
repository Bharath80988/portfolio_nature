import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { BotanicalCorner } from '../BotanicalDecor';

const HERO_ILLUSTRATION_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBO1LspdFcpx9QTVY9GcNbJZdpzTw0D4MAuZjkH5CYu34Z-n5OBdP_5ezVDJcFrEJg9ebAUpTy3256KB2BjkiKMreFdEaozZAkWiX88tSRyM3IzfoHPvPZa_5uMSFmb4jztMLLTIN8eONtIlJiNTVeQS-rUOtzcZToPet_SxxuP0EwXlXNhLmxIzmx9gaPBhFnnJNawhYB_BU5c4TSTmkpCEgZRdzw2QEh_ss3YfsPonOWQeOc3l8jM';

const SPECIALTIES = ['REST APIs', 'Real-Time Systems', 'Python & Django', 'Docker & DevOps'];

const CONTAINER_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.05,
    },
  },
};

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function HeroSection({ profile, onExplore, onConnect }) {
  const [imgFailed, setImgFailed] = useState(false);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 24, restDelta: 0.001 });
  const bgY = useTransform(smoothProgress, [0, 1], ['0%', '10%']);
  const contentY = useTransform(smoothProgress, [0, 1], ['0%', '5%']);

  const github = profile?.github_url || 'https://github.com/Bharath80988';
  const linkedin = profile?.linkedin_url || 'https://www.linkedin.com/in/bharath-d-163784257/';

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[calc(100vh-66px)] w-full overflow-hidden flex flex-col justify-between"
    >
      {/* Full-bleed HD Rose Meadow background scene with golden-rose glow & smooth parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden transform-gpu"
        aria-hidden="true"
      >
        {!imgFailed ? (
          <img
            src={HERO_ILLUSTRATION_URL}
            alt="Cinematic illustration of a young developer sitting beside a grand tree in a sunlit rose field, working on a laptop"
            onError={() => setImgFailed(true)}
            decoding="sync"
            fetchPriority="high"
            style={{ imageRendering: 'high-quality' }}
            className="animate-meadow w-full h-full object-cover object-left md:object-center will-change-transform transform-gpu contrast-[1.07] saturate-[1.14] brightness-[1.03]"
          />
        ) : (
          <div className="animate-meadow w-full h-full bg-gradient-to-br from-light-surface-container via-light-surface-container-low to-light-surface-variant" />
        )}

        {/* HD Golden-Rose Ambient Glow Aura */}
        <div
          className="animate-glow-pulse absolute -left-24 top-1/4 w-[540px] h-[540px] rounded-full pointer-events-none blur-3xl will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 236, 200, 0.55) 0%, rgba(253, 108, 118, 0.22) 45%, rgba(255, 248, 242, 0) 75%)',
          }}
        />
        <div
          className="animate-glow-pulse absolute left-1/3 bottom-12 w-[420px] h-[420px] rounded-full pointer-events-none blur-3xl will-change-transform"
          style={{
            animationDelay: '-3.5s',
            background:
              'radial-gradient(circle, rgba(255, 242, 221, 0.5) 0%, rgba(156, 213, 150, 0.2) 50%, rgba(255, 248, 242, 0) 78%)',
          }}
        />

        {/* Warm dappled sunlight rays */}
        <div
          className="animate-sunbeam absolute -top-24 left-1/4 w-[28rem] h-full rotate-12 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 248, 242, 0.5) 0%, rgba(255, 236, 200, 0.16) 55%, rgba(255, 248, 242, 0) 100%)',
          }}
        />

        {/* Directional editorial scrim for crisp contrast on right column */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-l from-light-surface/95 via-light-surface/75 to-transparent" />
        <div className="md:hidden absolute inset-0 bg-gradient-to-t from-light-surface via-light-surface/95 to-light-surface/30" />

        {/* Subtle botanical corner accent */}
        <BotanicalCorner side="right" className="-bottom-6 opacity-25" />
      </motion.div>

      {/* Main Hero Split: Scene left, Bharath's details right */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-xl flex-1 grid grid-cols-1 md:grid-cols-12 items-end md:items-center gap-gutter-xl transform-gpu"
      >
        <div className="hidden md:block md:col-span-6 lg:col-span-7" aria-hidden="true" />

        <motion.div
          variants={CONTAINER_VARIANTS}
          initial="hidden"
          animate="visible"
          className="md:col-span-6 lg:col-span-5 flex flex-col items-start gap-gutter-lg"
        >
          {/* Availability chip */}
          <motion.button
            variants={ITEM_VARIANTS}
            type="button"
            onClick={onConnect}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-gutter-sm px-4 py-1.5 rounded-full bg-light-surface-container-lowest/90 text-light-primary border border-light-outline-variant font-label text-label-md transition-colors duration-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary shadow-sm"
          >
            <span className="material-symbols-outlined text-body-md text-light-secondary" aria-hidden="true">
              local_florist
            </span>
            <span>Available for collaborations</span>
          </motion.button>

          {/* Name & Role */}
          <motion.div variants={ITEM_VARIANTS} className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm text-light-primary tracking-wider">
              CHENNAI, INDIA // BACKEND DEVELOPER
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface tracking-tight text-balance drop-shadow-sm">
              Bharath D.
            </h1>
            <p className="font-title text-title-lg text-light-on-secondary-container">
              {profile?.hero_headline || 'Backend Developer & Systems Architect'}
            </p>
          </motion.div>

          {/* Bio Details */}
          <motion.p
            variants={ITEM_VARIANTS}
            className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty"
          >
            {profile?.hero_subheadline ||
              'Backend-focused Software Developer experienced in building reliable REST APIs with Python, Django, DRF, Java, Docker, and real-time communication.'}
          </motion.p>

          {/* Craft Specialties */}
          <motion.div
            variants={ITEM_VARIANTS}
            className="flex flex-wrap items-center gap-gutter-sm"
            role="list"
            aria-label="Specialties"
          >
            {SPECIALTIES.map((spec) => (
              <motion.button
                key={spec}
                type="button"
                onClick={onExplore}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-surface-container-low/95 text-light-on-surface border border-light-outline-variant font-label text-label-md transition-colors duration-state-change hover:bg-light-surface-container hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>{spec}</span>
              </motion.button>
            ))}
          </motion.div>

          {/* Primary Actions */}
          <motion.div variants={ITEM_VARIANTS} className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <motion.button
              type="button"
              onClick={onExplore}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_outward
              </span>
              <span>Explore work</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={onConnect}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-light-surface-container-lowest/95 text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low hover:border-light-primary shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Let&apos;s connect</span>
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Subtle footer metadata & cinematic scroll cue */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin pb-gutter-lg pt-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md text-light-on-surface">
        <div className="inline-flex items-center gap-gutter-sm px-3.5 py-1.5 rounded-full bg-light-surface/90 backdrop-blur-sm border border-light-outline-variant">
          <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
            eco
          </span>
          <span className="font-label text-label-sm text-light-on-surface">
            BUILDING IN THE OPEN • ROSE MEADOW EDITION
          </span>
        </div>

        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-surface/85 backdrop-blur-sm border border-light-outline-variant/80 font-label text-label-sm text-light-on-surface-variant"
        >
          <span className="material-symbols-outlined text-[16px] text-light-secondary" aria-hidden="true">
            keyboard_arrow_down
          </span>
          <span>Scroll through the meadow</span>
        </motion.div>

        <div className="flex items-center gap-gutter-md px-4 py-1.5 rounded-full bg-light-surface/90 backdrop-blur-sm border border-light-outline-variant">
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="font-label text-label-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            GitHub
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="font-label text-label-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
