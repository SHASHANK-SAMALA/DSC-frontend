import React from 'react';
import Navbar from "../ui/Navbar";
import Hero from "../ui/Hero";
import Features from "../ui/Features";
import HowItWorks from "../ui/HowItWorks";
import Benefits from "../ui/Benefits";
import Testimonials from "../ui/Testimonials";
import Pricing from "../ui/Pricing";
import FAQ from "../ui/FAQ";
import Footer from "../ui/Footer";

const Index = () => {
  return (
    <div style={{ 
      backgroundColor: '#000000', 
      minHeight: '100vh',
      color: 'white',
      fontFamily: 'Inter, Arial, sans-serif'
    }}>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Benefits />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Index;
