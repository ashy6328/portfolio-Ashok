import React from 'react';
import ThreeBackground from './components/ThreeBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectShowcase from './components/ProjectShowcase';
import GithubStats from './components/GithubStats';
import InteractiveDemos from './components/InteractiveDemos';
import ExperienceSection from './components/ExperienceSection';
import EducationAchievements from './components/EducationAchievements';
import CodingProfiles from './components/CodingProfiles';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen text-slate-100 bg-[#030712] selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* 3D WebGL Canvas Background */}
      <ThreeBackground />

      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero />
        <ProjectShowcase />
        <GithubStats />
        <InteractiveDemos />
        <ExperienceSection />
        <EducationAchievements />
        <CodingProfiles />
        <SkillsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
