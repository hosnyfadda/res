
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Project, JournalArticle } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Weather & Air Quality Dashboard',
    tagline: 'Real-time environmental insights.',
    description: 'A comprehensive Power BI dashboard tracking global weather and AQI metrics via API.',
    longDescription: 'Developed a real-time Weather & Air Quality Dashboard using Power BI and OpenWeatherMap API. The system displays current conditions, hourly/weekly forecasts, sunrise/sunset times, and AQI metrics across various cities. I applied advanced DAX for data modeling and implemented automated data duplication handling to ensure accuracy.',
    category: 'Data & BI',
    imageUrl: 'https://images.unsplash.com/photo-1590055531615-f16d36fed8a1?auto=format&fit=crop&q=80&w=1000',
    features: ['Real-time API Integration', 'Advanced DAX Modeling', 'Predictive Forecast Visuals']
  },
  {
    id: 'p2',
    name: 'AI-Powered PDF Assistant',
    tagline: 'Unlocking document intelligence.',
    description: 'An NLP application that extracts information and answers queries from complex PDF documents.',
    longDescription: 'Leveraging Hugging Face Transformers and LLMs, this tool allows users to upload dense PDFs and ask natural language questions. It uses semantic search to find relevant passages and generative AI to synthesize answers.',
    category: 'AI & ML',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000',
    features: ['RAG Architecture', 'Hugging Face LLMs', 'Context-Aware QA']
  },
  {
    id: 'p3',
    name: 'CubeSat Prototype & Telemetry',
    tagline: 'Space-ready instrumentation.',
    description: 'Hardware and software integration for a nanosatellite prototype with ground station monitoring.',
    longDescription: 'Managed the full lifecycle of a CubeSat prototype, including sensor integration (BME280, MPU6050), PCB design, and telemetry via NRF24 wireless modules.',
    category: 'Space Tech',
    imageUrl: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1000',
    features: ['Embedded C/C++', 'LabVIEW Ground Station', 'RF Telemetry']
  },
  {
    id: 'p4',
    name: 'Computer Vision Background Replacer',
    tagline: 'Seamless real-time segmentation.',
    description: 'AI-powered video processing for low-latency virtual background replacement.',
    longDescription: 'Built using OpenCV and CVzone, this application performs real-time semantic segmentation to isolate subjects from their background.',
    category: 'Vision',
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000',
    features: ['OpenCV / CVzone', 'Semantic Segmentation', 'Real-time Processing']
  }
];

export const CERTIFICATIONS = [
  { title: "Certified Machine Learning Engineer", issuer: "Professional Track" },
  { title: "Computer Vision Specialization", issuer: "NVIDIA Deep Learning Institute" },
  { title: "AI Track Professional", issuer: "Huawei ICT Academy" },
  { title: "Advanced Data Analysis", issuer: "Digital Egypt Youth (EYouth)" },
  { title: "AWS Cloud Practitioner", issuer: "Amazon Web Services" },
  { title: "Cybersecurity Essentials", issuer: "Cisco Networking Academy" },
  { title: "Power BI Data Analyst Associate", issuer: "Udemy Professional" },
  { title: "Python for Data Science & ML", issuer: "Coursera" },
  { title: "IoT & Embedded Systems", issuer: "Beni-Suef University" },
  { title: "SolidWorks 3D Modeling", issuer: "Professional Certification" },
  { title: "LabVIEW Core 1 & 2", issuer: "National Instruments" },
  { title: "Project Management Foundations", issuer: "LinkedIn Learning" }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
    {
        id: 1,
        title: "Navigating the New Space Age",
        date: "January 20, 2026",
        excerpt: "Why orbital precision and AI-driven navigation are critical for the next decade of space exploration.",
        image: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6" }, "Space navigation is no longer just about calculating orbits; it is about real-time, autonomous decision-making.")
        )
    }
];

export const BRAND_NAME = 'Hosny Fadda';
