import React from 'react';
import { Code, ExternalLink, Flame, CheckCircle, Terminal, Award } from 'lucide-react';

const profiles = [
  {
    platform: 'LeetCode',
    username: 'ashok6328',
    url: 'https://leetcode.com/u/ashok6328/',
    brandColor: 'text-[#f89f1b]',
    borderColor: 'hover:border-[#f89f1b]/50',
    tagBg: 'bg-[#f89f1b]/10 text-[#f89f1b]',
    accentGlow: 'from-[#f89f1b]/20 to-transparent',
    stats: '500+ Solved',
    focus: 'Data Structures, Tree Traversal, Dynamic Programming & Arrays',
    description: 'Active problem solver focusing on algorithmic complexity optimization, time-space efficiency, and recurring competitive patterns.'
  },
  {
    platform: 'GeeksforGeeks',
    username: 'sainiash2nnx',
    url: 'https://www.geeksforgeeks.org/user/sainiash2nnx/',
    brandColor: 'text-[#2f8d46]',
    borderColor: 'hover:border-[#2f8d46]/50',
    tagBg: 'bg-[#2f8d46]/10 text-[#2f8d46]',
    accentGlow: 'from-[#2f8d46]/20 to-transparent',
    stats: 'Consistent Practice',
    focus: 'Graph Algorithms, Greedy Heuristics, Recursion & C++ STL',
    description: 'Tackling extensive company-specific coding tracks, recursion trees, sorting mechanics, and object-oriented architecture.'
  },
  {
    platform: 'Coding Ninjas (Code360)',
    username: 'ashok_saini',
    url: 'https://www.naukri.com/code360/profile/06ebc6e8-fe68-431a-bddf-a648f4433eab',
    brandColor: 'text-[#f05a28]',
    borderColor: 'hover:border-[#f05a28]/50',
    tagBg: 'bg-[#f05a28]/10 text-[#f05a28]',
    accentGlow: 'from-[#f05a28]/20 to-transparent',
    stats: 'Algorithmic Mastery',
    focus: 'Binary Search, Two Pointers, Bit Manipulation & Strings',
    description: 'Structured topic-wise problem sets strengthening foundational CS fundamentals and rigorous edge-case testing.'
  }
];

export default function CodingProfiles() {
  return (
    <section id="coding-profiles" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Terminal className="w-4 h-4" />
              Algorithmic Proficiency
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Competitive Coding Profiles
            </h2>
            <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl">
              Over 500+ problems solved across leading competitive platforms, reinforcing mathematical reasoning, asymptotic analysis, and clean C++/Python solutions.
            </p>
          </div>

          <div className="mt-6 md:mt-0 glass-pill px-4 py-2 rounded-2xl flex items-center gap-3 border border-cyan-500/30">
            <Flame className="w-5 h-5 text-amber-400 animate-pulse" />
            <div>
              <p className="text-[11px] text-slate-400 font-mono">Total Verified Solutions</p>
              <p className="text-sm font-bold text-white font-code">500+ Problems Solved</p>
            </div>
          </div>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {profiles.map((p) => (
            <a
              key={p.platform}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`glass-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between border-white/10 ${p.borderColor} transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 relative overflow-hidden group`}
            >
              <div className={`absolute top-0 right-0 w-44 h-44 bg-gradient-to-br ${p.accentGlow} rounded-full blur-2xl pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity`} />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold font-mono ${p.tagBg}`}>
                    {p.platform}
                  </span>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                  @{p.username}
                </h3>
                <p className="text-xs font-semibold text-slate-300 mb-3 font-code">
                  Focus: {p.focus}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  {p.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="font-mono text-slate-400">{p.stats}</span>
                <span className="font-semibold text-cyan-400 group-hover:underline flex items-center gap-1">
                  View Profile ↗
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
