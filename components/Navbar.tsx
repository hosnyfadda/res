
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { BRAND_NAME } from '../constants';

interface NavbarProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMobileMenuOpen(false);
    onNavClick(e, targetId);
  };

  const textColorClass = (scrolled || mobileMenuOpen) ? 'text-slate-900' : 'text-white';

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || mobileMenuOpen ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-8 flex items-center justify-between">
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); onNavClick(e, ''); }}
            className={`text-2xl font-serif font-bold tracking-tighter z-50 transition-colors ${textColorClass}`}
          >
            {BRAND_NAME}
          </a>
          
          <div className={`hidden md:flex items-center gap-12 text-xs font-bold tracking-widest uppercase transition-colors ${textColorClass}`}>
            <a href="#products" onClick={(e) => handleLinkClick(e, 'products')} className="hover:text-blue-500 transition-colors">Portfolio</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-blue-500 transition-colors">Credentials</a>
            <a href="#journal" onClick={(e) => handleLinkClick(e, 'journal')} className="hover:text-blue-500 transition-colors">Insights</a>
          </div>

          <button 
            className={`block md:hidden z-50 transition-colors ${textColorClass}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
             {mobileMenuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div className={`fixed inset-0 bg-white z-40 flex flex-col justify-center items-center transition-all duration-500 ${
          mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
      }`}>
          <div className="flex flex-col items-center space-y-8 text-2xl font-serif font-bold text-slate-900">
            <a href="#products" onClick={(e) => handleLinkClick(e, 'products')}>Portfolio</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>Credentials</a>
            <a href="#journal" onClick={(e) => handleLinkClick(e, 'journal')}>Insights</a>
          </div>
      </div>
    </>
  );
};

export default Navbar;
