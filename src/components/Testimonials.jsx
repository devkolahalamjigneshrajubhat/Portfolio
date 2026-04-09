import React from 'react';
import { motion } from 'framer-motion';
import { Quotes } from '@phosphor-icons/react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "CEO, GrowthTech Solutions",
      text: "The new website paid for itself in the first 14 days. Lead volume increased by 200% and the quality of leads is significantly higher. Incredible ROI."
    },
    {
      name: "Mark Trovato",
      role: "Founder, Peak Performance",
      text: "Working with this agency was a game-changer. They didn't just build a pretty site, they understood our business model and engineered a machine to drive signups."
    },
    {
      name: "Emily Chen",
      role: "CMO, Elevate E-Commerce",
      text: "Speed, precision, and an eye for high-end design. Our conversion rate jumped from 1.2% to 3.5% within a month of launch."
    }
  ];

  return (
    <section className="py-24 bg-surfaceHighlight border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-16 text-center">Don't Take Our Word For It</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-surface border border-border p-8 rounded-2xl relative"
            >
              <Quotes size={40} weight="fill" className="text-accent/20 absolute top-6 right-6" />
              <p className="text-lg text-textSecondary mb-8 relative z-10 leading-relaxed">"{test.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-surfaceHighlight rounded-full border border-border flex items-center justify-center font-bold text-lg text-textPrimary">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-textPrimary">{test.name}</h4>
                  <p className="text-sm text-textSecondary">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
