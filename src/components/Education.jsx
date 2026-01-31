import React from 'react';
import SectionTitle from './SectionTitle';
import { education } from '../data/portfolioData.jsx';
import { motion } from 'framer-motion';
import { FaUniversity, FaSchool, FaGraduationCap } from 'react-icons/fa';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: i => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.5,
    },
  }),
};

const Education = () => {
  const getIcon = (institution) => {
    const lower = institution.toLowerCase();
    if (lower.includes("iiitm") || lower.includes("university") || lower.includes("college")) {
      return <FaUniversity className="text-accent-1 text-3xl" />;
    }
    if (lower.includes("senior") || lower.includes("higher")) {
      return <FaGraduationCap className="text-accent-1 text-3xl" />;
    }
    return <FaSchool className="text-accent-1 text-3xl" />;
  };

  return (
    <section id="education" className="py-20 bg-secondary-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle id="education-title">Education</SectionTitle>
        
        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              className="bg-primary-bg p-6 rounded-lg shadow-xl hover:shadow-accent-1/20 transition-shadow duration-300"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              custom={index}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-secondary-bg rounded-full flex items-center justify-center">
                  {getIcon(edu.institution)}
                </div>
                <div className="flex-grow">
                  <h4 className="text-xl font-semibold text-text-primary mb-1">{edu.institution}</h4>
                  <p className="text-text-secondary font-medium mb-1">{edu.degree}</p>
                  <p className="text-sm text-accent-1 font-mono">{edu.duration}</p>
                  {/* {edu.score && <p className="text-sm text-text-secondary font-mono mt-1">{edu.score}</p>} */}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
