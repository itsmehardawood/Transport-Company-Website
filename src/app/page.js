'use client';
import React from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Fleet from '../components/Fleet';
import Testimonials from '../components/Testimonials';
import Partners from '../components/Partners';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import WhatsAppWidget from '../components/WhatsAppWidget';

const TransportWebsite = () => {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Fleet />
      <Testimonials />
      <Partners />
      <Contact />
      <Footer />
      <WhatsAppWidget />
    </div>
  );
};

export default TransportWebsite;