
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Project } from '../types';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack }) => {
  return (
    <div className="pt-24 min-h-screen bg-white animate-fade-in-up">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 pb-24">
        <button onClick={onBack} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 mb-12">
          ← Back to Portfolio
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img src={project.imageUrl} alt={project.name} className="w-full h-full object-cover" />
          </div>

          <div className="flex flex-col justify-center">
             <span className="text-sm font-bold text-blue-600 uppercase tracking-[0.2em] mb-4">{project.category}</span>
             <h1 className="text-5xl md:text-7xl font-serif text-slate-900 mb-8 leading-tight">{project.name}</h1>
             <p className="text-xl text-slate-600 font-light leading-relaxed mb-12 border-l-4 border-blue-600 pl-8 italic">
               {project.longDescription || project.description}
             </p>

             <div className="space-y-8">
               <div>
                 <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Technical Stack</h4>
                 <div className="flex flex-wrap gap-2">
                   {project.features.map((f, i) => (
                     <span key={i} className="px-4 py-2 bg-slate-100 text-slate-700 text-[10px] font-bold uppercase rounded-full">
                       {f}
                     </span>
                   ))}
                 </div>
               </div>
               
               <div className="pt-8">
                  <button className="px-10 py-5 bg-slate-900 text-white text-[10px] uppercase font-bold tracking-widest rounded-xl hover:bg-blue-600 transition-colors shadow-lg">
                     View Source Code
                  </button>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
