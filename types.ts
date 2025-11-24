import React from 'react';

export interface Project {
  id: number;
  title: string;
  category: string;
  shortDescription: string; // Concise for card
  content: string; // Markdown supported for modal
  imageUrl: string;
  technologies: string[];
  demoUrl: string;
  repoUrl: string;
}

export interface Skill {
  name: string;
  icon: React.ReactNode; 
  level: number; 
}

export enum SectionId {
  HOME = 'home',
  WORK = 'work',
  SKILLS = 'skills',
  CONTACT = 'contact'
}

export interface NavItem {
  label: string;
  href: SectionId;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}