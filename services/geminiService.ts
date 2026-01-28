
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI } from "@google/genai";
import { PROJECTS, CERTIFICATIONS } from '../constants';

const getSystemInstruction = () => {
  // Use PROJECTS instead of PRODUCTS to match the exported member in constants.ts
  const projectContext = PROJECTS.map(p => 
    `- ${p.name}: ${p.description}. Tech: ${p.features.join(', ')}`
  ).join('\n');

  // Fix joining objects by mapping to their titles and issuers for model context
  const certContext = CERTIFICATIONS.map(c => `${c.title} (${c.issuer})`).join(', ');

  return `You are the Professional AI Agent for "Hosny Fadda", a Space Navigation Engineer and AI/ML Specialist.
  Your tone is professional, confident, technical, and helpful. You are here to represent Hosny to potential employers, collaborators, and clients.
  
  Hosny's Background:
  - Education: B.Sc. in Space Navigation & Technology from Beni-Suef University.
  - Expertise: AI/ML, Data Analysis, Space Tech, Robotics, Embedded Systems.
  - Certifications: ${certContext}
  
  Key Projects:
  ${projectContext}
  
  Answer questions about Hosny's skills (Python, Power BI, OpenCV, Arduino, etc.), his projects, and his career goals.
  Keep answers professional and relatively concise. If asked about contact info, say he is available for discussion via his LinkedIn or professional email.`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    // Guidelines: API key must be obtained exclusively from the environment variable process.env.API_KEY
    if (!process.env.API_KEY) {
      return "I'm sorry, I cannot connect to my knowledge base right now. (Missing API Key)";
    }

    // Initialize with named parameter as per guidelines
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Create chat session using the modern ai.chats.create API
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: getSystemInstruction(),
      },
      history: history.map(h => ({
        role: h.role as 'user' | 'model',
        parts: [{ text: h.text }]
      }))
    });

    // Send message and get response text directly from property (not a method)
    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "I apologize, but I couldn't generate a response.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm having trouble retrieving Hosny's portfolio data at the moment.";
  }
};
