import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react';

// Vite/React Best Practice: Import images inside src/assets to allow bundler optimization
import meameImage from '../assets/images/meame-cafe.png';
import snehaImage from '../assets/images/sneha-travels.png';
import andhraImage from '../assets/images/andhra-spice.png';
import shopnestImage from '../assets/images/shopnest-auth.png';

const Projects = () => {
  const projects = [
    {
      title: "MeAme Cafe Digital Experience",
      category: "Local Business",
      metric: "85% Increase in Table Reservations",
      image: meameImage,
      problem: "High foot traffic but virtually zero online discovery. Hungry customers couldn't easily view the menu or secure a table from their smartphones.",
      solution: "A mobile-first brand experience featuring an immersive digital menu and a zero-friction reservation system.",
      features: ["Zero-friction mobile reservation system", "Interactive, high-performance digital menu", "Story-driven branding capturing ambiance"]
    },
    {
      title: "Sneha Travels Booking Engine",
      category: "Service Business",
      metric: "3x Higher Daily Ride Inquiries",
      image: snehaImage,
      problem: "Customers found traditional contact forms too slow and cumbersome, leading to massive drop-offs for emergency/luxury rides.",
      solution: "A streamlined, high-trust digital portal directly integrated with a 1-click WhatsApp pipeline for instant quotes.",
      features: ["1-Click direct WhatsApp booking", "Premium 24/7 fleet showcase", "Strategic trust indicators & safety guarantees"]
    },
    {
      title: "Andhra Spice Ordering Platform",
      category: "Food & Beverage",
      metric: "$15K Monthly Direct Order Revenue",
      image: andhraImage,
      problem: "The restaurant was bleeding 30% profit margins to third-party delivery apps due to the absence of an in-house ordering portal.",
      solution: "A vibrant, culturally-authentic direct ordering engine that incentivizes direct purchases to capture first-party data.",
      features: ["Direct-to-consumer digital ordering", "High-impact spatial layout for photography", "Automated order confirmation routing"]
    },
    {
      title: "ShopNest Identity Portal",
      category: "E-Commerce",
      metric: "28% Lift in Account Creations",
      image: shopnestImage,
      problem: "High guest-checkout rates meant the brand couldn't effectively run email retention or cart abandonment campaigns.",
      solution: "An incentivized, hyper-clean identity capture environment that rewards buyers for creating an account right at high purchase intent.",
      features: ["Conversion-focused incentive framing", "Ultra-clean, distraction-free architecture", "Seamless transition to checkout pipeline"]
    }
  ];

  return (
    <section id="work" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Recent Wins</h2>
            <p className="text-textSecondary text-lg max-w-xl">We don't just show pretty pictures. We show the business impact of our design decisions.</p>
          </div>
          <a href="#contact" className="hover:text-accent font-semibold flex items-center gap-2 border-b border-border hover:border-accent pb-1 transition-colors">
            Start Your Project <ArrowUpRight />
          </a>
        </div>

        <div className="space-y-24">
          {projects.map((project, idx) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-6 aspect-[4/3] rounded-2xl bg-surfaceHighlight border border-border relative overflow-hidden flex items-center justify-center group-hover:border-accent/50 transition-colors shadow-2xl">
                 <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent z-10"></div>
                 <img 
                    src={project.image} 
                    alt={project.title} 
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }} 
                 />
                 {/* Fallback pattern if image is missing */}
                 <div className="hidden absolute inset-0 w-full h-full bg-surface border border-border rounded-lg shadow-xl flex-col scale-75 opacity-50">
                    <div className="h-6 w-full border-b border-border bg-surfaceHighlight flex items-center px-3 gap-1.5">
                       <div className="w-2 h-2 rounded-full bg-border"></div>
                       <div className="w-2 h-2 rounded-full bg-border"></div>
                    </div>
                    <div className="flex-1 p-6 flex flex-col gap-4">
                       <span className="text-textSecondary text-sm">Image pending upload...</span>
                    </div>
                 </div>
              </div>
              
              <div className="lg:col-span-6 flex flex-col">
                <span className="text-accent text-sm font-bold uppercase tracking-widest mb-3">{project.category}</span>
                <h3 className="text-3xl lg:text-4xl font-display font-bold mb-6">{project.title}</h3>
                
                <div className="bg-surface border border-border rounded-xl p-6 mb-8 transform -translate-x-4 lg:-ml-12 relative z-10 shadow-2xl">
                  <p className="text-xl font-bold text-textPrimary mb-1">Result: {project.metric}</p>
                </div>
                
                <div className="space-y-6 text-textSecondary">
                  <div>
                    <strong className="text-textPrimary block mb-1">The Problem:</strong>
                    {project.problem}
                  </div>
                  <div>
                    <strong className="text-textPrimary block mb-1">The Solution:</strong>
                    {project.solution}
                  </div>
                  <div>
                    <strong className="text-textPrimary block mb-2">Key Features:</strong>
                    <ul className="space-y-1">
                      {project.features.map(feature => (
                        <li key={feature} className="flex items-start gap-2 text-sm">
                           <span className="text-accent">•</span> 
                           <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
