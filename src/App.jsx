import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FloatingContacts from './components/FloatingContacts';
import Gallery from './components/Gallery';
import About from './components/About';
import Services from './components/Services';
import Music from './components/Music';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useScrollAnimation } from './hooks/useScrollAnimation';

function App() {
  // Initialize scroll animations
  useScrollAnimation();

  return (
    <>
      <Navbar />
      <Hero />
      <Gallery />
      <About />
      <Services />
      <Music />
      <Contact />
      <FloatingContacts />
      <Footer />
    </>
  );
}

export default App;
