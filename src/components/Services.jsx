import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, RocketLaunch, Storefront, ChartBar } from '@phosphor-icons/react';
import { formatINR } from '../utils/currency';

const Services = () => {
  const packages = [
    {
      title: "Starter",
      price: formatINR(4999),
      timeline: "1 Week",
      icon: <Storefront size={32} className="text-accent" />,
      description: "A high-converting landing page designed to capture local leads and sell your service.",
      features: ["Custom Landing Page", "Mobile Optimization", "WhatsApp Lead Flow", "Basic SEO Build", "Contact Form"],
      popular: false
    },
    {
      title: "Growth",
      price: formatINR(9999),
      timeline: "2-3 Weeks",
      icon: <RocketLaunch size={32} className="text-accent" />,
      description: "A complete, multi-page digital presence that establishes premium authority for your business.",
      features: ["Up to 5 Custom Pages", "Modern Animations", "Local SEO Setup", "Speed Optimization", "Google Maps Integration"],
      popular: true
    },
    {
      title: "Pro",
      price: `${formatINR(19999)}+`,
      timeline: "4+ Weeks",
      icon: <ChartBar size={32} className="text-accent" />,
      description: "The ultimate growth engine. A comprehensive website bundled with long-term digital strategy.",
      features: ["Unlimited Pages Strategy", "Full Content Writing", "Advanced Technical SEO", "Conversion Tracking", "Priority Maintenance"],
      popular: false
    }
  ];

  return (
    <section id="services" className="py-24 relative bg-surfaceHighlight border-y border-border">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Investment Packages</h2>
          <p className="text-textSecondary text-lg max-w-2xl mx-auto">Transparent pricing for premium results. We don't just build websites; we build business assets.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={pkg.title}
              className={`relative bg-surface border ${pkg.popular ? 'border-accent shadow-glow' : 'border-border'} rounded-2xl p-8 flex flex-col h-full hover:-translate-y-2 transition-transform duration-300`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-background text-sm font-bold px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="mb-6">{pkg.icon}</div>
              <h3 className="text-2xl font-display font-bold text-textPrimary mb-2">{pkg.title}</h3>
              <p className="text-textSecondary mb-6 min-h-[48px]">{pkg.description}</p>
              
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-4xl font-display font-bold text-textPrimary">{pkg.price}</span>
              </div>
              <p className="text-sm border-b border-border pb-6 mb-6 text-textSecondary uppercase tracking-wider">Timeline: {pkg.timeline}</p>

              <ul className="flex-1 space-y-4 mb-8">
                {pkg.features.map(feature => (
                  <li key={feature} className="flex items-start gap-3 text-textPrimary">
                    <CheckCircle size={20} weight="fill" className="text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a href="#contact" className={`w-full text-center py-3 rounded-md font-bold transition-colors ${pkg.popular ? 'bg-accent text-background hover:bg-accentHover' : 'bg-surfaceHighlight text-textPrimary border border-border hover:border-accent'}`}>
                Select Package
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
