import React from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { motion } from 'motion/react';

const allProjects = [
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
  },
  {
    title: "Crypto Tracker",
    description: "Real-time cryptocurrency tracking app with advanced charting and portfolio management.",
    image: "https://picsum.photos/seed/crypto/800/600",
    tags: ["React Native", "Web3", "API"],
    index: 3
  },
  {
    title: "E-commerce Platform",
    description: "A fully functional e-commerce solution with seamless checkout and inventory management.",
    image: "https://picsum.photos/seed/shop/800/600",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    index: 4
  },
  {
    title: "AI Chat Assistant",
    description: "Intelligent chatbot powered by GPT-4 for automated customer support and personal assistance.",
    image: "https://picsum.photos/seed/chat/800/600",
    tags: ["OpenAI", "Python", "FastAPI"],
    index: 5
  }
];

export default function Projects() {
  return (
    <div className="pt-32 pb-24 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-6 leading-none"
          >
            MY <span className="text-emerald-500">WORK</span>
          </motion.h1>
          <p className="text-zinc-400 text-lg max-w-2xl">
            A comprehensive collection of projects ranging from web applications to creative motion design and AI experiments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProjects.map((project) => (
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
    </div>
  );
}
