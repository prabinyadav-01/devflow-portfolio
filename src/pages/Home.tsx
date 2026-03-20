import React from 'react';
import Hero from '../components/Hero';
import { ProjectCard } from '../components/ProjectCard';
import { motion } from 'motion/react';

const featuredProjects = [
  {
    title: "AI Image Generator",
    description: "A next-gen AI tool that generates stunning visuals from text prompts using advanced diffusion models.",
    image: "https://picsum.photos/seed/ai-gen/800/600",
    tags: ["React", "AI", "Node.js"],
    index: 0
  },
  {
    title: "Motion Design Studio",
    description: "An interactive platform for creating complex web animations with ease and precision.",
    image: "https://picsum.photos/seed/motion/800/600",
    tags: ["Framer Motion", "Three.js", "GSAP"],
    index: 1
  },
  {
    title: "SaaS Dashboard",
    description: "A high-performance analytics dashboard for modern software teams with real-time data.",
    image: "https://picsum.photos/seed/dashboard/800/600",
    tags: ["TypeScript", "Tailwind", "D3.js"],
    index: 2
  }
];

export default function Home() {
  return (
    <div>
      <Hero />
      
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-4"
            >
              TECH <span className="text-emerald-500">STACK</span>
            </motion.h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              I use a modern and powerful set of tools to build high-performance digital products.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              "React", "TypeScript", "Node.js", "Tailwind", "Framer Motion", 
              "Three.js", "PostgreSQL", "Docker", "AWS", "Python", "TensorFlow", "PyTorch"
            ].map((skill, i) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5, borderColor: 'rgba(16, 185, 129, 0.5)' }}
                className="bg-zinc-900/30 border border-white/5 p-6 rounded-2xl text-center group transition-all"
              >
                <span className="text-zinc-500 font-bold text-sm group-hover:text-emerald-400 transition-colors uppercase tracking-widest">{skill}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-4"
              >
                FEATURED <span className="text-emerald-500">PROJECTS</span>
              </motion.h2>
              <p className="text-zinc-400 max-w-md">
                A selection of my most impactful work in software development and creative design.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-emerald-500 font-bold flex items-center space-x-2 group"
            >
              <span>View All Projects</span>
              <div className="w-8 h-[1px] bg-emerald-500 group-hover:w-12 transition-all" />
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard 
                key={project.title} 
                title={project.title}
                description={project.description}
                image={project.image}
                tags={project.tags}
                index={project.index}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-emerald-500 rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-4xl md:text-7xl font-bold text-black tracking-tighter mb-8 leading-none">
                READY TO START<br />
                YOUR NEXT PROJECT?
              </h2>
              <button className="bg-black text-white px-10 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform">
                Let's Talk
              </button>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path fill="#000" d="M44.7,-76.4C58.1,-69.2,69.2,-58.1,76.4,-44.7C83.6,-31.3,86.9,-15.7,85.2,-0.9C83.6,13.8,77.1,27.7,68.4,40.1C59.7,52.5,48.8,63.5,35.8,71.1C22.8,78.7,7.7,82.9,-7.7,81.4C-23.1,79.9,-38.8,72.7,-51.8,62.1C-64.8,51.5,-75.1,37.5,-80.4,22.1C-85.7,6.7,-86,-10.1,-80.7,-25.3C-75.4,-40.5,-64.5,-54.1,-51.1,-61.3C-37.7,-68.5,-21.8,-69.3,-6.2,-68.2C9.4,-67.1,25.1,-64.1,44.7,-76.4Z" transform="translate(100 100)" />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
