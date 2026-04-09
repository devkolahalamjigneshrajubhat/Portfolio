import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">About Us</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">We're an anti-fluff digital agency focused on one thing: <span className="text-transparent bg-clip-text bg-gradient-to-r from-textPrimary to-textSecondary">Your Growth.</span></h2>
          <p className="text-xl text-textSecondary mb-12 leading-relaxed">
            Beautiful design is meaningless if it doesn't solve a business problem. 
            We combine high-end aesthetics with conversion psychology to build websites that don't just look good—they perform. 
            Your website should be your best salesperson, working 24/7.
          </p>
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-accent/50 to-transparent">
             <div className="bg-surface px-8 py-3 rounded-full text-textPrimary font-semibold text-lg border border-border">
               Partner with experts who care about your bottom line.
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
