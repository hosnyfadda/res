
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

// Broadened category and added price? to support interchangeable usage in various components
export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription?: string;
  category: string;
  imageUrl: string;
  features: string[];
  repoUrl?: string;
  price?: number;
}

/** 
 * Added Product interface to resolve errors in components/CartDrawer.tsx, 
 * Checkout.tsx, ProductCard.tsx, and ProductDetail.tsx 
 */
export interface Product extends Project {
  price: number;
}

export interface JournalArticle {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  content: React.ReactNode;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export type ViewState = 
  | { type: 'home' }
  | { type: 'project', project: Project }
  | { type: 'journal', article: JournalArticle };
