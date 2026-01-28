
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { BRAND_NAME } from '../constants';

interface FooterProps {
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  return (
    <footer className="bg-slate-900 pt-32 pb-16 px-8 text-slate-400">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
        <div className="md:col-span-6">
          <h4 className="text-4xl font-serif text-white mb-8">{BRAND_NAME}</h4>
          <p className="max-w-md font-light leading-relaxed text-lg">
            Engineering the future of space navigation and intelligent systems. 
            Available for collaboration on high-impact technical projects.
          </p>
        </div>
        
        <div className="md:col-span-3">
          <h4 className="font-bold text-white mb-8 text-[10px] uppercase tracking-widest">Navigation</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-blue-400 transition-colors">Portfolio</a></li>
            <li><a href="#about" onClick={(e) => onLinkClick(e, 'about')} className="hover:text-blue-400 transition-colors">Credentials</a></li>
            <li><a href="#journal" onClick={(e) => onLinkClick(e, 'journal')} className="hover:text-blue-400 transition-colors">Insights</a></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-bold text-white mb-8 text-[10px] uppercase tracking-widest">Connect</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-blue-400 transition-colors">LinkedIn</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">GitHub</a></li>
            <li><a href="#" className="hover:text-blue-400 transition-colors">Professional Email</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto mt-32 pt-8 border-t border-slate-800 flex justify-between items-center text-[10px] uppercase tracking-widest font-bold">
        <p>&copy; 2026 {BRAND_NAME}. Built with AI Precision.</p>
        <p>Location: International / Remote</p>
      </div>
    </footer>
  );
};

export default Footer;
