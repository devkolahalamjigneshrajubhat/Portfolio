import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-background py-12 border-t border-border text-center">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-display font-bold tracking-tight text-textPrimary mb-6 uppercase">
          Eagle <span className="text-accent">Tech</span>
        </h2>
        <div className="flex justify-center gap-8 mb-8 text-textSecondary">
          <a href="#services" className="hover:text-accent transition-colors">Services</a>
          <a href="#work" className="hover:text-accent transition-colors">Work</a>
          <a href="#about" className="hover:text-accent transition-colors">About</a>
          <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
        </div>
        <p className="text-sm text-textSecondary opacity-50">
          © {new Date().getFullYear()} Eagle Tech Web Designers. All Rights Reserved. Results guaranteed.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
