import React, { useState } from 'react';
import { Layers, Terminal, Database, Cpu, Network, Wrench, BookOpen } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: Terminal,
    color: 'from-blue-500/20 to-cyan-500/10',
    skills: [
      { name: 'C++', level: 'Advanced (DSA & Heuristics)' },
      { name: 'Python', level: 'Advanced (ML & AI Pipelines)' },
      { name: 'SQL', level: 'Intermediate (Relational DBs)' },
      { name: 'JavaScript (ES6+)', level: 'Intermediate (Web Apps)' },
      { name: 'HTML5 & CSS3', level: 'Advanced (Responsive/Glass)' }
    ]
  },
  {
    title: 'AI, Machine Learning & Algorithms',
    icon: Cpu,
    color: 'from-purple-500/20 to-indigo-500/10',
    skills: [
      { name: 'Scikit-Learn', level: 'Core Pipelines & Models' },
      { name: 'XGBoost', level: 'Ensemble Classification' },
      { name: 'Pandas & NumPy', level: 'Data Preprocessing & Math' },
      { name: 'Minimax & Alpha-Beta', level: 'Game Theory & Pruning' },
      { name: 'Computer Vision', level: 'Image & Feature Extraction' }
    ]
  },
  {
    title: 'Enterprise Integration & EDI',
    icon: Network,
    color: 'from-cyan-500/20 to-emerald-500/10',
    skills: [
      { name: 'ANSI X12 Standard', level: 'EDI Document Syntax' },
      { name: 'EDIFACT', level: 'International B2B Standard' },
      { name: 'EDI 850 / 810 / 856', level: 'PO, Invoice, ASN Flows' },
      { name: 'Schema Mapping', level: 'Data Transformation Rules' },
      { name: 'AS2 / SFTP Protocols', level: 'Secure Document Exchange' }
    ]
  },
  {
    title: 'Developer Tools & Platforms',
    icon: Wrench,
    color: 'from-amber-500/20 to-orange-500/10',
    skills: [
      { name: 'Git & GitHub', level: 'Branching, PRs & CI' },
      { name: 'Jupyter Notebook', level: 'Data Exploration' },
      { name: 'Streamlit', level: 'Interactive ML Web Apps' },
      { name: 'Oracle Cloud (OCI)', level: 'Certified Data Science' },
      { name: 'Linux / Bash', level: 'CLI Automation & Env' }
    ]
  },
  {
    title: 'Computer Science Coursework',
    icon: BookOpen,
    color: 'from-pink-500/20 to-rose-500/10',
    skills: [
      { name: 'Data Structures & Algorithms', level: '500+ Solved Challenges' },
      { name: 'Object-Oriented Programming', level: 'Polymorphism & Design' },
      { name: 'Database Management (DBMS)', level: 'Normalization & Queries' },
      { name: 'Operating Systems', level: 'Processes & Concurrency' },
      { name: 'Computer Networks', level: 'OSI Model & Protocols' }
    ]
  }
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-xs font-semibold text-cyan-400 mb-4 border border-cyan-500/30">
            <Layers className="w-3.5 h-3.5" />
            Technical Arsenal
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills & Domain Expertise
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Comprehensive skill tree spanning low-level algorithms, data science, enterprise B2B data interchange, and modern software development.
          </p>
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="glass-panel rounded-3xl p-6 sm:p-7 border-white/10 hover:border-cyan-500/40 transition-all duration-300 relative overflow-hidden group hover:shadow-xl hover:shadow-cyan-500/5"
              >
                <div className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-br ${cat.color} rounded-full blur-2xl pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity`} />

                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-cyan-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {cat.title}
                  </h3>
                </div>

                <div className="space-y-3">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-between text-xs"
                    >
                      <span className="font-semibold text-slate-200 font-mono">{skill.name}</span>
                      <span className="text-[11px] text-slate-400">{skill.level}</span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
