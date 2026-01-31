import React from 'react';
import SectionTitle from './SectionTitle';
import { personalInfo } from '../data/portfolioData.jsx';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-secondary-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle id="about-title">About Me</SectionTitle>
        
        <motion.div 
          className="max-w-3xl mx-auto text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-lg text-text-secondary leading-relaxed">
            Hello! I'm Rajiv Ranjan, a passionate Software Developer from ABV-IIITM Gwalior with a strong foundation in computer science and expertise in building scalable, efficient applications. My journey into tech is fueled by a desire to learn, innovate, and contribute to projects that make a difference. I thrive in collaborative environments and am always excited to tackle new challenges.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;