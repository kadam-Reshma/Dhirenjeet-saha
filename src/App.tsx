import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ErpExplorer } from './components/ErpExplorer';
import { AdvisorySection } from './components/AdvisorySection';
import { TrainingSection } from './components/TrainingSection';
import { StaffingSection } from './components/StaffingSection';
import { ClientsAndStories } from './components/ClientsAndStories';
import { LeadershipSection } from './components/LeadershipSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState<string>('General Consultation');

  function handleConsult(topic?: string) {
    if (topic) {
      setSelectedTopic(topic);
    }
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header onConsult={handleConsult} />
      <main className="flex-1">
        <Hero onConsult={handleConsult} />
        <AboutSection />
        <ErpExplorer onConsult={handleConsult} />
        <AdvisorySection onConsult={handleConsult} />
        <TrainingSection onConsult={handleConsult} />
        <StaffingSection onConsult={handleConsult} />
        <ClientsAndStories />
        <LeadershipSection />
        <ContactSection selectedTopic={selectedTopic} />
      </main>
      <Footer />
    </div>
  );
}
