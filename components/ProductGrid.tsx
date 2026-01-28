
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import ProjectCard from './ProjectCard';

const categories = ['All', 'AI & ML', 'Data & BI', 'Space Tech', 'Robotics', 'Vision'];

interface ProductGridProps {
  onProjectClick: (project: Project) => void;
}

const ProjectGrid: React.FC<ProductGridProps> = ({ onProjectClick }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="products" className="py-32 px-6 md:px-12 bg-white">
      <div className="max-w-[1800px] mx-auto">
        <div className="mb-24 text-center max-w-2xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-serif text-slate-900 mb-8">Selected Works</h2>
          <div className="flex flex-wrap justify-center gap-6 pt-6 border-t border-slate-100">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[10px] font-bold uppercase tracking-[0.2em] pb-1 border-b-2 transition-all ${
                  activeCategory === cat ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {filtered.map(p => <ProjectCard key={p.id} project={p} onClick={onProjectClick} />)}
        </div>
      </div>
    </section>
  );
};

export default ProjectGrid;
