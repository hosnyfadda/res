
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {

  return (
    <div className="pt-24 min-h-screen bg-[#F8FAFC] animate-fade-in-up">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 pb-24">
        
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors mb-8"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Portfolio
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Left: Main Image */}
          <div className="flex flex-col gap-4">
            <div className="w-full aspect-[4/5] bg-slate-200 overflow-hidden rounded-2xl shadow-lg">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col justify-center max-w-xl">
             <span className="text-sm font-medium text-blue-600 uppercase tracking-widest mb-2">{product.category}</span>
             <h1 className="text-4xl md:text-5xl font-serif text-slate-900 mb-6">{product.name}</h1>
             
             <p className="text-slate-600 leading-relaxed font-light text-lg mb-8 border-b border-slate-200 pb-8">
               {product.longDescription || product.description}
             </p>

             <div className="flex flex-col gap-4">
               <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-2">Technical Highlights</h4>
               <ul className="space-y-3 text-sm text-slate-600">
                 {product.features.map((feature, idx) => (
                   <li key={idx} className="flex items-center gap-3">
                     <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                     {feature}
                   </li>
                 ))}
               </ul>

               <div className="mt-12 flex gap-4">
                  <button className="px-8 py-4 bg-slate-900 text-white text-xs uppercase tracking-widest font-bold hover:bg-blue-600 transition-colors rounded-lg">
                     View Project Repository
                  </button>
               </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
