import React, { useState, useEffect } from 'react';
import { List, X } from '@phosphor-icons/react';

// ✅ IMPORT LOGO from src/assets (Vite recommended approach)
// Make sure you place your transparent background logos inside src/assets/images/
import eagleLogo from '../../assets/images/eagle-logo.png';
// ⚠️ UNCOMMENT THE LINE BELOW ONLY AFTER placing the eagle-hover.png file in the directory
// import eagleHoverLogo from '../../assets/images/eagle-hover.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-background/80 backdrop-blur-md border-border py-4' : 'bg-transparent border-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* BRANDING COMPONENT */}
        <a href="#" className="flex items-center gap-x-3 md:gap-x-4 group">
          {/* LOGO - Left Side */}
          <div className="relative flex items-center justify-center shrink-0">
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-[2.0]"></div>
            
            {/* Default Logo (Minimalist) */}
            <img 
               src={eagleLogo} 
               alt="Eagle Tech Logo" 
               className="h-10 w-10 md:h-[48px] md:w-[48px] object-contain relative z-10 transition-all duration-500 group-hover:opacity-0 group-hover:scale-95 group-hover:rotate-[-5deg]"
               onError={(e) => {
                 e.target.style.display = 'none';
                 e.target.parentElement.querySelector('.fallback-icon').style.display = 'flex';
               }}
            />
            
            {/* Hover Logo (Cybernetic Eagle) */}
            {/* ⚠️ UNCOMMENT THIS WHEN eagle-hover.png EXISTS 
            <img 
               src={eagleHoverLogo} 
               alt="Cybernetic Eagle Logo" 
               className="absolute inset-0 h-10 w-10 md:h-[48px] md:w-[48px] object-contain z-20 opacity-0 scale-95 rotate-[5deg] group-hover:opacity-100 group-hover:scale-110 group-hover:rotate-0 group-hover:drop-shadow-[0_0_15px_theme('colors.accent')] transition-all duration-500"
            />
            */}

            {/* Fallback Icon */}
            <div className="fallback-icon hidden h-10 w-10 md:h-[48px] md:w-[48px] bg-surfaceHighlight border border-accent/50 rounded-lg items-center justify-center relative z-10 group-hover:scale-110 transition-transform duration-300">
               <span className="text-xl font-display font-bold text-accent">E</span>
            </div>
          </div>
          
          {/* TEXT - Right Side */}
          <div className="flex flex-col justify-center">
            <span className="text-xl md:text-[24px] font-display font-bold tracking-tight text-textPrimary leading-none uppercase mb-0.5">
              Eagle <span className="text-accent">Tech</span>
            </span>
            <span className="text-[10px] md:text-[11px] font-medium text-textSecondary uppercase tracking-[0.2em]">
              Web Designers
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-textSecondary hover:text-textPrimary transition-colors">
                {link.name}
              </a>
            ))}
          </div>
          <a href="tel:+919160416478" className="px-5 py-2.5 bg-textPrimary text-background font-semibold rounded-md hover:bg-accent hover:text-background transition-colors text-sm">
            Book a Call
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-textPrimary" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <List size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-surface border-b border-border py-6 px-6 flex flex-col gap-6 shadow-2xl">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-lg font-medium text-textSecondary hover:text-textPrimary" onClick={() => setMobileMenuOpen(false)}>
              {link.name}
            </a>
          ))}
          <a href="tel:+919160416478" className="w-full text-center px-5 py-3 bg-accent text-background font-bold rounded-md hover:bg-accentHover transition-colors mt-2" onClick={() => setMobileMenuOpen(false)}>
            Book a Call
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
