import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChartLineUp, ShieldCheck } from '@phosphor-icons/react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border mb-8">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              <span className="text-xs font-semibold text-textSecondary uppercase tracking-wider">Accepting New Clients</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight mb-6">
              We Build Websites That <span className="text-transparent bg-clip-text bg-gradient-to-r from-textPrimary to-textSecondary">Print Money</span>.
            </h1>
            
            <p className="text-lg md:text-xl text-textSecondary mb-10 max-w-lg leading-relaxed">
              Stop losing leads to ugly, slow websites. We design and develop high-conversion digital experiences that turn visitors into paying clients.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a href={`tel:${import.meta.env.VITE_CONTACT_PHONE}`} className="group flex items-center justify-center gap-2 px-8 py-4 bg-accent text-background font-bold text-base rounded-md hover:bg-accentHover transition-colors shadow-glow hover:shadow-glow-strong">
                Book a Free Strategy Call
              </a>
              <a href={import.meta.env.VITE_WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center px-8 py-4 bg-surfaceHighlight border border-border text-textPrimary font-semibold text-base rounded-md hover:bg-border transition-colors">
                Chat on WhatsApp
              </a>
            </div>

            <div className="mt-12 flex items-center gap-8 border-t border-border pt-8 w-full max-w-lg">
              <div className="flex flex-col">
                <span className="text-3xl font-display font-bold text-textPrimary">15+</span>
                <span className="text-sm text-textSecondary mt-1">Projects Delivered</span>
              </div>
              <div className="h-12 w-px bg-border"></div>
              <div className="flex flex-col">
                <span className="flex items-center gap-2 text-3xl font-display font-bold text-textPrimary">
                  $150K <ChartLineUp size={24} className="text-accent" />
                </span>
                <span className="text-sm text-textSecondary mt-1">Client Revenue Generated</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            {/* Visual placeholder for Hero Image / Dashboard Mockup */}
            <div className="relative w-full aspect-square md:aspect-[4/3] bg-surface border border-border rounded-2xl p-4 shadow-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-surfaceHighlight to-transparent opacity-50"></div>
              
              {/* Mock UI Elements */}
              <div className="w-full h-8 border-b border-border flex items-center px-4 gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-border"></div>
                <div className="w-3 h-3 rounded-full bg-border"></div>
                <div className="w-3 h-3 rounded-full bg-border"></div>
              </div>
              
              <div className="flex gap-4 mb-6">
                <div className="flex-1 h-32 bg-surfaceHighlight rounded-lg border border-border flex flex-col justify-end p-4">
                  <div className="w-1/2 h-2 bg-textSecondary/20 rounded mb-2"></div>
                  <div className="w-3/4 h-6 bg-accent/20 border border-accent/30 rounded"></div>
                </div>
                <div className="flex-1 h-32 bg-surfaceHighlight rounded-lg border border-border flex flex-col justify-end p-4">
                  <div className="w-1/3 h-2 bg-textSecondary/20 rounded mb-2"></div>
                  <div className="w-full h-8 bg-textPrimary/10 rounded"></div>
                </div>
              </div>

              <div className="w-full h-48 bg-surfaceHighlight rounded-lg border border-border relative overflow-hidden group-hover:border-accent/40 transition-colors duration-500">
                {/* Fake Chart Lines */}
                <svg className="absolute bottom-0 w-full h-full preserve-3d" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0,100 L0,80 Q25,90 50,50 T100,20 L100,100 Z" fill="rgba(0, 240, 255, 0.1)" />
                  <path d="M0,80 Q25,90 50,50 T100,20" fill="none" stroke="#00F0FF" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                </svg>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-surface border border-border px-6 py-4 rounded-xl shadow-xl flex items-center gap-4">
                 <ShieldCheck size={32} weight="fill" className="text-accent" />
                 <div>
                   <p className="text-sm font-bold text-textPrimary">Conversion Rate</p>
                   <p className="text-xl font-display font-bold text-accent">+42.8%</p>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
