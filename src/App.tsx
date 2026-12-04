/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {ExperienceSection} from './components/ExperienceSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ProjectDetailModal} from './components/ProjectDetailModal';
import {SkillsSection} from './components/SkillsSection';
import {WorkSection} from './components/WorkSection';
import {FloatingFolderItem, ProjectItem} from './data/portfolioData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const handleFolderAction = (folder: FloatingFolderItem) => {
    if (folder.filterCategory) {
      setSelectedCategory(folder.filterCategory);
    } else if (folder.targetSection === '#work') {
      setSelectedCategory('All');
    }

    const target = document.querySelector(folder.targetSection);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F7F3] text-[#171717]">
        <Navbar />

        <main className="flex-1">
          <HeroSection onFolderAction={handleFolderAction} />
          <AboutSection />
          <WorkSection
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onOpenProjectDetails={setActiveProject}
          />
          <ExperienceSection />
          <SkillsSection />
          <ContactSection />
        </main>

        <Footer />

        <ProjectDetailModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
