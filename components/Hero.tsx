
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

const Hero: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      try {
        window.history.pushState(null, '', `#${targetId}`);
      } catch (err) {
      }
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[800px] overflow-hidden bg-[#0F172A]">
      
      {/* Background Image - Space / Tech */}
      <div className="absolute inset-0 w-full h-full">
        <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000" 
            alt="Data and Space background" 
            className="w-full h-full object-cover grayscale contrast-[0.8] brightness-[0.4]"
        />
        <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-start text-left md:items-center md:text-center px-6">
        <div className="animate-fade-in-up w-full md:w-auto">
          <span className="block text-xs md:text-sm font-medium uppercase tracking-[0.2em] text-blue-400 mb-6 backdrop-blur-sm bg-blue-500/10 px-4 py-2 rounded-full mx-0 md:mx-auto w-fit">
            Space Navigation & AI Engineer
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-normal text-white tracking-tight mb-8">
            Navigating the <span className="italic text-blue-200">future.</span>
          </h1>
          <p className="max-w-2xl mx-0 md:mx-auto text-lg md:text-xl text-slate-300 font-light leading-relaxed mb-12">
            Bridging the gap between space instrumentation and intelligent data. <br/>
            Specializing in AI, Machine Learning, and Real-time Visualization.
          </p>
          
          <a 
            href="#products" 
            onClick={(e) => handleNavClick(e, 'products')}
            className="group relative px-10 py-4 bg-blue-600 text-white rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-blue-500 transition-all duration-500 overflow-hidden shadow-lg inline-block"
          >
            <span className="relative z-10">Explore Portfolio</span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-white/30">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
