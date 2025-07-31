import React from 'react';
import ErrorBoundary from './components/ErrorBoundary';
import ConsoleChecker from './components/ConsoleChecker';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import FeaturedEvents from './components/FeaturedEvents';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <ErrorBoundary>
      <div className="App">
        <Navbar />
        <Hero />
        <Services />
        <FeaturedEvents />
        <Testimonials />
        <Contact />
        <Footer />
        <ConsoleChecker />
      </div>
    </ErrorBoundary>
  );
}

export default App; 