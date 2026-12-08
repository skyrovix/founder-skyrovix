import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Services from './components/Services';

import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';

const CursorFollower = () => {
  const [pos, setPos] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <motion.div
      animate={{ x: pos.x - 150, y: pos.y - 150 }}
      transition={{ type: 'spring', stiffness: 80, damping: 20, mass: 0.8 }}
      style={{
        position: 'fixed', width: '300px', height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 9999, mixBlendMode: 'screen',
      }}
    />
  );
};

function App() {
  return (
    <div className="app" style={{ position: 'relative' }}>
      <CursorFollower />
      <Navbar />
      <main>
        <Hero />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <About />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Skills />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Experience />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Services />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Projects />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Certificates />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Contact />
        </motion.div>
      </main>
      <footer style={{
        padding: '48px 20px', textAlign: 'center',
        color: 'var(--text-dim)', borderTop: '1px solid var(--glass-border)',
        marginTop: '0px', fontSize: '0.9rem',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="glow-line" style={{ marginBottom: '24px' }} />
          <p style={{ color: '#e2e8f0', fontWeight: 600, marginBottom: '8px' }}>
            Hariharan S — Founder &amp; Lead Dev at Skyrovix
          </p>
          <p style={{ marginBottom: '16px', fontSize: '0.85rem' }}>
            Full Stack Developer · AI Developer · Student Entrepreneur · Tamil Nadu, India
          </p>
          <nav aria-label="Official websites and social profiles" style={{
            display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '18px',
            marginBottom: '18px', fontSize: '0.85rem',
          }}>
            <a href="https://founder.skyrovix.in/" style={{ color: '#94a3b8', textDecoration: 'none' }}>founder.skyrovix.in</a>
            <a href="https://skyrovix.in/" target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8', textDecoration: 'none' }}>skyrovix.in</a>
            <a href="https://skyrovix.online/" target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8', textDecoration: 'none' }}>skyrovix.online</a>
            <a href="https://www.linkedin.com/in/hariharan-s-92b566381" target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8', textDecoration: 'none' }}>LinkedIn</a>
            <a href="https://github.com/hariharan1022" target="_blank" rel="noopener noreferrer" style={{ color: '#94a3b8', textDecoration: 'none' }}>GitHub</a>
            <a href="mailto:hariharanmahesh34@gmail.com" style={{ color: '#94a3b8', textDecoration: 'none' }}>Email</a>
          </nav>
          <p style={{ fontSize: '0.8rem' }}>&copy; {new Date().getFullYear()} Hariharan S — Founder of Skyrovix. Built with React &amp; Passion.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
