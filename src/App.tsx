import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="min-h-screen bg-white">
      <Header onSearchChange={setSearchTerm} />
      <Hero />
      <Gallery searchTerm={searchTerm} />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;