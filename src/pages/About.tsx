import React from 'react';
import { motion } from 'motion/react';
import { Code, Palette, BrainCircuit, Rocket, Zap, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-8 leading-none">
              CRAFTING THE<br />
              <span className="text-emerald-500">NEXT GENERATION</span><br />
              OF DIGITAL
            </h1>
            <div className="space-y-6 text-zinc-400 text-lg">
              <p>
                I am a software developer with a passion for building elegant solutions to complex problems. 
                My journey started with a fascination for how things work under the hood, which led me to 
                the world of software development.
              </p>
              <p>
                Beyond standard development, I specialize in motion design and animation, bringing static 
                interfaces to life with fluid, meaningful transitions. I also explore the cutting edge of 
                AI generation, integrating intelligent features into modern applications.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden border border-white/10">
              <img
                src="https://picsum.photos/seed/dev-profile/800/800"
                alt="Profile"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-emerald-500 text-black p-8 rounded-3xl font-bold text-2xl rotate-3">
              5+ YEARS<br />
              EXPERIENCE
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {[
            { icon: Code, title: "Software Dev", desc: "Expertise in React, Node.js, and modern web architectures." },
            { icon: Palette, title: "Animation", desc: "Creating fluid user experiences with Framer Motion and GSAP." },
            { icon: BrainCircuit, title: "AI Generation", desc: "Leveraging LLMs and diffusion models for smart apps." }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 bg-zinc-900/50 border border-white/10 rounded-[2.5rem] hover:border-emerald-500/50 transition-colors"
            >
              <item.icon className="w-12 h-12 text-emerald-500 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
              <p className="text-zinc-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-12 tracking-tighter">MY CORE VALUES</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Rocket, label: "Innovation" },
              { icon: Zap, label: "Performance" },
              { icon: Heart, label: "User-Centric" },
              { icon: Code, label: "Clean Code" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10">
                  <item.icon className="w-6 h-6 text-emerald-500" />
                </div>
                <span className="text-zinc-400 font-bold uppercase tracking-widest text-xs">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
