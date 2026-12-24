import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { WorkProcess } from './components/WorkProcess';
import type { ProjectItem } from './data/portfolio';

export default function App() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>('');

  const handleSelectService = (topic: string) => {
    setSelectedTopic(topic);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#04060d] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Projects onSelectProject={setActiveProject} />
        <Skills />
        <Services onSelectService={handleSelectService} />
        <WorkProcess />
        <Contact selectedTopic={selectedTopic} />
      </main>

      <Footer />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
