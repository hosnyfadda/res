
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { CERTIFICATIONS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-[#F8FAFC]">
      <div className="py-32 px-6 md:px-12 max-w-[1800px] mx-auto">
        <div className="flex flex-col lg:flex-row items-start gap-24 mb-40">
          <div className="lg:w-1/3">
            <h2 className="text-5xl md:text-7xl font-serif text-slate-900 leading-tight">
              A trajectory of <span className="italic">growth.</span>
            </h2>
          </div>
          <div className="lg:w-2/3 max-w-3xl">
            <p className="text-2xl text-slate-600 font-light leading-relaxed mb-12">
              My engineering philosophy is rooted in continuous validation. I combine academic rigor in Space Navigation with industry-certified expertise in AI and Data Science.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 pt-12 border-t border-slate-200">
               <div>
                 <span className="block text-4xl font-serif text-blue-600 mb-2">12+</span>
                 <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Core Projects</span>
               </div>
               <div>
                 <span className="block text-4xl font-serif text-blue-600 mb-2">30+</span>
                 <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Technical Certs</span>
               </div>
               <div>
                 <span className="block text-4xl font-serif text-blue-600 mb-2">2+</span>
                 <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Deep Specializations</span>
               </div>
            </div>
          </div>
        </div>

        {/* Certification Grid */}
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-24 overflow-hidden relative">
           <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[100px] -mr-48 -mt-48"></div>
           <div className="relative z-10">
             <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-400 mb-12 block">Verified Credentials</span>
             <h3 className="text-4xl md:text-6xl font-serif text-white mb-20 leading-tight max-w-2xl">
               Industry Expertise <br/> & Certifications.
             </h3>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
               {CERTIFICATIONS.map((cert, idx) => (
                 <div key={idx} className="group border-b border-slate-800 pb-8 hover:border-blue-500 transition-colors">
                    <span className="text-blue-500 font-mono text-[10px] mb-4 block">[{String(idx+1).padStart(2, '0')}]</span>
                    <h4 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-2 leading-snug">{cert.title}</h4>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{cert.issuer}</p>
                 </div>
               ))}
             </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default About;
