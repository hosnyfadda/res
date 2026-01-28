
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <div className="group cursor-pointer" onClick={() => onClick(project)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-100 rounded-2xl mb-6 shadow-sm">
        <img 
          src={project.imageUrl} 
          alt={project.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="bg-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest text-slate-900 shadow-xl">
                View Project
            </span>
        </div>
      </div>
      <div className="text-left">
        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-2 block">{project.category}</span>
        <h3 className="text-2xl font-serif text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">{project.name}</h3>
        <p className="text-sm text-slate-500 font-light mt-2">{project.tagline}</p>
      </div>
    </div>
  );
};

export default ProjectCard;
