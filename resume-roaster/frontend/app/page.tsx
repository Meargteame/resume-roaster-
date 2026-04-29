'use client';

import { useState, useEffect } from 'react';
import Nav from './(marketing)/components/Nav';
import Hero from './(marketing)/components/Hero';
import HowItWorks from './(marketing)/components/HowItWorks';
import SampleRoast from './(marketing)/components/SampleRoast';
import Testimonials from './(marketing)/components/Testimonials';
import Pricing from './(marketing)/components/Pricing';
import FAQ from './(marketing)/components/FAQ';
import CTABanner from './(marketing)/components/CTABanner';
import Footer from './(marketing)/components/Footer';
import './(marketing)/landing.css';

export default function LandingPage() {
  useEffect(() => {
    // Scroll reveal
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { 
        if (e.isIntersecting) e.target.classList.add('visible'); 
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Nav />
      <Hero />
      <HowItWorks />
      <SampleRoast />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTABanner />
      <Footer />
    </>
  );
}
