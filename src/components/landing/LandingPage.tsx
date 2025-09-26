'use client';

import { motion } from 'framer-motion';
import Header from './Header';
import HeroSection from './HeroSection';
import FeatureHighlights from './FeatureHighlights';
import DemoPreview from './DemoPreview';
import HowItWorks from './HowItWorks';
import Testimonials from './Testimonials';
import Footer from './Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <HeroSection />
        <FeatureHighlights />
        <DemoPreview />
        <HowItWorks />
        <Testimonials />
        <Footer />
      </motion.div>
    </div>
  );
}
