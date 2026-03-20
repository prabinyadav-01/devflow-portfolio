"use client";
import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, image, tags, link, github, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-zinc-900/50 border border-white/10 rounded-3xl overflow-hidden hover:border-emerald-500/50 transition-colors"
    >
      <div className="aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
          {title}
        </h3>
        
        <p className="text-zinc-400 text-sm mb-6 line-clamp-2">
          {description}
        </p>
        
        <div className="flex items-center space-x-4">
          {link && (
            <a href={link} className="text-white hover:text-emerald-400 transition-colors">
              <ExternalLink className="w-5 h-5" />
            </a>
          )}
          {github && (
            <a href={github} className="text-white hover:text-emerald-400 transition-colors">
              <Github className="w-5 h-5" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
