import Background from './components/Background';
import Contact from './components/Contact';
import Embers from './components/Embers';
import FeaturedProjects from './components/FeaturedProjects';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Nav from './components/Nav';
import QuestLog from './components/QuestLog';
import Skills from './components/Skills';
import { useQuestFlash } from './hooks/useQuestFlash';
import { useReveal } from './hooks/useReveal';

export default function App() {
  const {
    flashedIds,
    expandedIds,
    toggleJob,
    setAllExpanded,
    selectStop,
  } = useQuestFlash();
  useReveal();

  return (
    <>
      <div className="ambient" aria-hidden="true" />
      <Embers />
      <Nav />
      <main className="wrap" id="top">
        <Hero onSelectStop={selectStop} />
        <FeaturedProjects />
        <QuestLog
          flashedIds={flashedIds}
          expandedIds={expandedIds}
          onToggleJob={toggleJob}
          onSetAllExpanded={setAllExpanded}
          onJumpToJob={selectStop}
        />
        <Skills />
        <Background />
        <Contact />
      </main>
      <div className="wrap">
        <Footer />
      </div>
    </>
  );
}
