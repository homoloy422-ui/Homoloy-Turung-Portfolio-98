import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import ProjectDetail from './components/ProjectDetail';
import ScrollVideoBackground from './components/ScrollVideoBackground';
import Footer from './components/Footer';
import { PROJECTS } from './constants';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-transparent font-sans text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      <ScrollVideoBackground />
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Work Section */}
        <section id="work" className="pt-32 pb-[50vh] px-6 bg-transparent overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="max-w-2xl"
              >
                <h2 className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-4">
                  Selected Work
                </h2>
                <h3 className="text-5xl md:text-7xl font-display font-bold text-gray-900 leading-[0.95]">
                  Case studies of <span className="text-blue-600 italic">impactful</span> design.
                </h3>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="hidden md:block"
              >
                <p className="text-lg text-gray-500 max-w-xs text-right leading-relaxed">
                  A collection of projects that showcase my process and problem-solving skills.
                </p>
              </motion.div>
            </div>
            
            <div className="flex flex-col gap-0">
              {PROJECTS.map((project, index) => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  index={index} 
                  onView={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </section>
        
        {/* Testimonial Section */}
        <section className="py-32 px-6 bg-white/10 backdrop-blur-sm relative overflow-hidden">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-gray-900"
            >
              <span className="text-6xl font-serif italic mb-8 block opacity-50">"</span>
              <h3 className="text-3xl md:text-4xl font-display font-medium leading-relaxed mb-12">
                Homoloy has an incredible ability to translate complex business requirements into intuitive and beautiful user experiences. He's a true professional and a joy to work with.
              </h3>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img src="https://costly-magenta-k8lyz1n5cg.edgeone.app/hoychoy%20client.jpeg" alt="Sarah Johnson" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-gray-900">Shradhanshu Baruah</p>
                  <p className="text-sm text-blue-600">Owner, Hoychoy Cafe</p>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_70%)] pointer-events-none"></div>
        </section>
      </main>
      
      <Footer />

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail 
            project={selectedProject} 
            onBack={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
