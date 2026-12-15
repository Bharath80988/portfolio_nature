import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { api } from '../lib/api';
import { startCalmSoundscape, stopCalmSoundscape } from '../lib/calmAudio';
import CompassNav from '../components/CompassNav';
import AmbientMeadow from '../components/AmbientMeadow';
import { RoseDivider } from '../components/BotanicalDecor';
import AssistantWidget from '../components/AssistantWidget';
import HeroSection from '../components/sections/HeroSection';
import ChapterFiveSkills from '../components/sections/ChapterFiveSkills';
import ExperienceSection from '../components/sections/ExperienceSection';
import EducationSection from '../components/sections/EducationSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import ChapterSixCraft from '../components/sections/ChapterSixCraft';
import ContactSection from '../components/sections/ContactSection';

const SECTIONS = ['hero', 'skills', 'experience', 'education', 'projects', 'craft', 'contact'];

export default function PortfolioWorldPage() {
  const [home, setHome] = useState(null);
  const [experiences, setExperiences] = useState([]);
  const [education, setEducation] = useState(null);
  const [projects, setProjects] = useState([]);
  const [active, setActive] = useState('hero');
  const [guideOpen, setGuideOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [calmActive, setCalmActive] = useState(false);

  useEffect(() => {
    return () => stopCalmSoundscape();
  }, []);

  function toggleCalm() {
    if (calmActive) {
      stopCalmSoundscape();
      setCalmActive(false);
    } else {
      const started = startCalmSoundscape();
      setCalmActive(Boolean(started));
    }
  }

  useEffect(() => {
    api.getHome().then(setHome).catch(console.error);
    api.getExperience().then(setExperiences).catch(console.error);
    api.getEducation().then(setEducation).catch(console.error);
    api.getProjects().then(setProjects).catch(console.error);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-35% 0px -45% 0px' }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  function jump(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <div
        className={`relative min-h-screen bg-light-surface text-light-on-surface ${
          motionPaused ? 'animations-paused' : ''
        }`}
      >
        {/* Site-wide floating rose petals & golden sunlit motes */}
        <AmbientMeadow petalCount={14} includeMotes className="fixed inset-0" />

        <CompassNav
          activeId={active}
          onJump={jump}
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((prev) => !prev)}
          calmActive={calmActive}
          onToggleCalm={toggleCalm}
        />
        <main className="relative z-10 pb-16 lg:pb-0">
          <HeroSection
            profile={home?.profile}
            onExplore={() => jump('projects')}
            onConnect={() => jump('contact')}
          />
          <RoseDivider />
          <ChapterFiveSkills />
          <RoseDivider />
          <ExperienceSection experiences={experiences} />
          <RoseDivider />
          <EducationSection
            education={education?.education}
            certifications={education?.certifications || []}
          />
          <RoseDivider />
          <ProjectsSection projects={projects} />
          <RoseDivider />
          <ChapterSixCraft onOpenGuide={() => setGuideOpen(true)} />
          <ContactSection profile={home?.profile} />
        </main>
        <AssistantWidget openExternal={guideOpen} onToggleExternal={setGuideOpen} />
      </div>
    </MotionConfig>
  );
}
