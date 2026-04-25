import { useState } from 'react';
import './index.css';

import Loader     from './components/Loader';
import Cursor     from './components/Cursor';
import ScrollBar  from './components/ScrollBar';
import Navbar     from './components/Navbar';
import Hero       from './components/Hero';
import Projects   from './components/Projects';
import Skills      from './components/Skills';
import Experience  from './components/Experience';
import Manifesto  from './components/Manifesto';
import WaveBreak  from './components/WaveBreak';
import Contact    from './components/Contact';
import Footer     from './components/Footer';
import EasterEgg  from './components/EasterEgg';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="grain relative min-h-screen" style={{ background:'#080808' }}>
      <Cursor />
      <ScrollBar />
      <EasterEgg />

      {/* Loader always mounted until done */}
      <Loader onDone={() => setLoaded(true)} />

      {/* Content fades in after loader */}
      <div style={{ opacity: loaded ? 1 : 0, transition:'opacity .3s' }}>
        <Navbar />
        <main>
          <Hero />
          <WaveBreak />
          <Projects />
          <WaveBreak />
          <Skills />
          <WaveBreak />
          <Experience />
          <WaveBreak />
          <Manifesto />
          <WaveBreak />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
