import React from 'react';
import { TrendingUp, GitCommit, GitPullRequest, Flame, Terminal, Star, Code2 } from 'lucide-react';
import { Github } from './Icons';

export default function GithubStats() {
  return (
    <section id="github-stats" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-xs font-semibold text-cyan-400 mb-4 border border-cyan-500/30">
            <GitCommit className="w-3.5 h-3.5" />
            Live GitHub Telemetry & Activity
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            GitHub & Algorithmic Stats
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Real-time activity metrics, commit streaks, language distribution, and problem-solving benchmarks.
          </p>
        </div>

        {/* Quick Highlights Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-5xl mx-auto">
          <div className="glass-panel p-4 rounded-2xl border-white/10 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-mono text-slate-400">Public Repos</p>
              <p className="text-base font-bold text-white font-code">14+ Repositories</p>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border-white/10 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-mono text-slate-400">DSA Solved</p>
              <p className="text-base font-bold text-white font-code">500+ Solved</p>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border-white/10 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-mono text-slate-400">Primary Langs</p>
              <p className="text-base font-bold text-white font-code">C++, Python, JS</p>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border-white/10 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-mono text-slate-400">Environment</p>
              <p className="text-base font-bold text-white font-code">Git & Linux CLI</p>
            </div>
          </div>
        </div>

        {/* Dynamic Stats Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          
          {/* Card 1: Main GitHub Stats */}
          <div className="glass-panel rounded-3xl p-5 sm:p-7 border-white/10 hover:border-cyan-500/40 transition-all flex flex-col justify-between group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">GitHub Performance Card</span>
              <span className="text-[11px] font-mono text-slate-400">@ashy6328</span>
            </div>
            <div className="flex items-center justify-center p-2 rounded-2xl bg-[#030712]/60 border border-white/5 overflow-hidden">
              <img
                src="https://github-readme-stats.vercel.app/api?username=ashy6328&show_icons=true&theme=tokyonight&hide_border=true&bg_color=030712&title_color=06b6d4&text_color=94a3b8&icon_color=38bdf8"
                alt="Ashok's GitHub Stats"
                className="w-full h-auto max-w-md object-contain hover:scale-[1.02] transition-transform duration-300"
                loading="lazy"
              />
            </div>
          </div>

          {/* Card 2: GitHub Streak Stats */}
          <div className="glass-panel rounded-3xl p-5 sm:p-7 border-white/10 hover:border-blue-500/40 transition-all flex flex-col justify-between group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-blue-400 uppercase tracking-wider">Commit Streak Telemetry</span>
              <span className="text-[11px] font-mono text-slate-400">Continuous Growth</span>
            </div>
            <div className="flex items-center justify-center p-2 rounded-2xl bg-[#030712]/60 border border-white/5 overflow-hidden">
              <img
                src="https://github-readme-streak-stats.herokuapp.com/?user=ashy6328&theme=tokyonight&hide_border=true&background=030712&ring=06b6d4&fire=06b6d4&currStreakNum=06b6d4&sideNums=38bdf8&sideLabels=94a3b8"
                alt="Ashok's GitHub Streak"
                className="w-full h-auto max-w-md object-contain hover:scale-[1.02] transition-transform duration-300"
                loading="lazy"
              />
            </div>
          </div>

          {/* Card 3: Top Languages */}
          <div className="glass-panel rounded-3xl p-5 sm:p-7 border-white/10 hover:border-purple-500/40 transition-all flex flex-col justify-between group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-purple-400 uppercase tracking-wider">Most Used Languages</span>
              <span className="text-[11px] font-mono text-slate-400">Codebase Breakdown</span>
            </div>
            <div className="flex items-center justify-center p-2 rounded-2xl bg-[#030712]/60 border border-white/5 overflow-hidden">
              <img
                src="https://github-readme-stats.vercel.app/api/top-langs/?username=ashy6328&layout=compact&theme=tokyonight&hide_border=true&bg_color=030712&title_color=06b6d4&text_color=94a3b8"
                alt="Ashok's Top Languages"
                className="w-full h-auto max-w-md object-contain hover:scale-[1.02] transition-transform duration-300"
                loading="lazy"
              />
            </div>
          </div>

          {/* Card 4: LeetCode Algorithmic Benchmark */}
          <div className="glass-panel rounded-3xl p-5 sm:p-7 border-white/10 hover:border-amber-500/40 transition-all flex flex-col justify-between group">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-amber-400 uppercase tracking-wider">LeetCode Solved Problems</span>
              <span className="text-[11px] font-mono text-slate-400">@ashok6328</span>
            </div>
            <div className="flex items-center justify-center p-2 rounded-2xl bg-[#030712]/60 border border-white/5 overflow-hidden">
              <img
                src="https://leetcard.jacoblin.cool/ashok6328?theme=dark&font=Inter"
                alt="LeetCode Stats"
                className="w-full h-auto max-w-md object-contain hover:scale-[1.02] transition-transform duration-300"
                loading="lazy"
              />
            </div>
          </div>

        </div>

        {/* View on GitHub CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com/ashy6328"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all hover:-translate-y-0.5 active:scale-95"
          >
            <Github className="w-4 h-4" />
            Explore Full GitHub Profile (@ashy6328)
            <span className="text-cyan-200">↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}
