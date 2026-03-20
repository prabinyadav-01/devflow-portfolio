import React from 'react';
import { motion } from 'motion/react';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <h3 className="text-white font-bold text-xl tracking-tighter">DEVFLOW</h3>
            <p className="text-zinc-400 text-sm max-w-xs">
              Building the future of software, animation, and AI generation. 
              Crafting digital experiences that matter.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest">Connect</h4>
            <div className="flex space-x-4">
              {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -4, color: '#10b981' }}
                  className="text-zinc-400 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest">Newsletter</h4>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-zinc-900 border border-white/10 rounded-l-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 w-full"
              />
              <button className="bg-emerald-500 text-black px-4 py-2 rounded-r-lg text-sm font-bold hover:bg-emerald-600 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-zinc-500 text-xs">
            © {new Date().getFullYear()} DEVFLOW. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
