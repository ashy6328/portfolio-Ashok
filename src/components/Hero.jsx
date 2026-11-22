import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Terminal, 
  Award, 
  Cpu, 
  CheckCircle2, 
  FileCode,
  Download
} from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Ambient Radial Mesh Lights */}
      <div className="ambient-glow bg-cyan-500 w-[500px] h-[500px] -top-24 -left-24"></div>
      <div className="ambient-glow bg-purple-600 w-[450px] h-[450px] top-1/2 -right-32"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Top Pill / Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill text-xs sm:text-sm text-cyan-300 font-medium mb-6 shadow-lg shadow-cyan-500/10 border border-cyan-500/30 animate-float">
            <Award className="w-4 h-4 text-cyan-400" />
            <span>Oracle Cloud 2025 Certified Data Science Professional</span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="hidden sm:inline text-slate-300">EDI Trainee @ Programmers.io</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
            Architecting <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-400">Scalable ML</span> & Algorithmic Software
          </h1>

          {/* Subtitle / Bio */}
          <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed mb-8 max-w-3xl">
            Hi, I’m <strong className="text-white font-semibold">Ashok Saini</strong>. A B.Tech Computer Science student at{' '}
            <span className="text-cyan-300 font-medium">JECRC Foundation, Jaipur (CGPA: 8.22)</span>, an EDI Trainee at{' '}
            <span className="text-cyan-300 font-medium">Programmers.io</span>, and a passionate builder of AI engines, predictive models, and high-performance algorithms.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all hover:-translate-y-0.5 active:scale-95"
            >
              Explore GitHub Projects
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#demos"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-panel hover:bg-white/10 text-white font-semibold text-sm border-white/15 hover:border-cyan-400/50 shadow-lg transition-all hover:-translate-y-0.5 active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Try Live Interactive Demos
            </a>

            <a
              href="/Ashok_Saini_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white font-medium text-sm border border-slate-700/60 transition-all hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4 text-slate-400" />
              Download Resume
            </a>
          </div>

          {/* Social Proof Stats Matrix */}
          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-left">
            <div className="glass-panel p-4 sm:p-5 rounded-2xl border-white/10 hover:border-cyan-500/40 transition-all">
              <div className="flex items-center gap-2 text-cyan-400 mb-1">
                <FileCode className="w-4 h-4" />
                <span className="text-2xl sm:text-3xl font-extrabold text-white font-code">500+</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-200">DSA Problems Solved</p>
              <p className="text-[11px] text-slate-400">LeetCode, GFG & CodeStudio</p>
            </div>

            <div className="glass-panel p-4 sm:p-5 rounded-2xl border-white/10 hover:border-blue-500/40 transition-all">
              <div className="flex items-center gap-2 text-blue-400 mb-1">
                <Cpu className="w-4 h-4" />
                <span className="text-2xl sm:text-3xl font-extrabold text-white font-code">8.22</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-200">B.Tech CGPA</p>
              <p className="text-[11px] text-slate-400">JECRC Foundation, Jaipur</p>
            </div>

            <div className="glass-panel p-4 sm:p-5 rounded-2xl border-white/10 hover:border-purple-500/40 transition-all">
              <div className="flex items-center gap-2 text-purple-400 mb-1">
                <Terminal className="w-4 h-4" />
                <span className="text-2xl sm:text-3xl font-extrabold text-white font-code">EDI & B2B</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-200">Integration Trainee</p>
              <p className="text-[11px] text-slate-400">Programmers.io (X12, 850/810)</p>
            </div>

            <div className="glass-panel p-4 sm:p-5 rounded-2xl border-white/10 hover:border-emerald-500/40 transition-all">
              <div className="flex items-center gap-2 text-emerald-400 mb-1">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-2xl sm:text-3xl font-extrabold text-white font-code">OCI '25</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-200">Oracle Certified</p>
              <p className="text-[11px] text-slate-400">Data Science Professional</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
