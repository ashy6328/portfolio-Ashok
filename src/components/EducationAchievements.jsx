import React from 'react';
import { 
  GraduationCap, 
  Award, 
  Trophy, 
  Users, 
  CheckCircle2, 
  ExternalLink,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function EducationAchievements() {
  const triggerConfetti = () => {
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="achievements" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-xs font-semibold text-cyan-400 mb-4 border border-cyan-500/30">
            <Award className="w-3.5 h-3.5" />
            Credentials & Recognition
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Education & Certifications
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Academic distinction, international industry certification, and hackathon recognition.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Column 1: Academic Background (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-6">
              <GraduationCap className="w-5 h-5 text-cyan-400" />
              Academic Foundation
            </h3>

            {/* B.Tech */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 border-white/10 hover:border-cyan-500/40 transition-all relative overflow-hidden group">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Undergraduate Degree</span>
                <span className="text-xs font-bold font-code px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 self-start sm:self-auto">
                  CGPA: 8.22 / 10
                </span>
              </div>
              <h4 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                B.Tech in Computer Science & Engineering
              </h4>
              <p className="text-slate-300 text-sm font-medium mb-3">
                JECRC Foundation, Jaipur (Rajasthan)
              </p>
              <p className="text-xs text-slate-400 font-mono mb-4">
                2022 – 2026 (Final Year)
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                Core coursework includes Data Structures & Algorithms, Object-Oriented Programming (OOP), Machine Learning, Database Management Systems (DBMS), and Computer Networks.
              </p>
            </div>

            {/* Senior Secondary & Secondary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-panel rounded-2xl p-5 border-white/10 hover:border-blue-500/40 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono text-slate-400 uppercase">Class XII (Senior Sec.)</span>
                  <span className="text-xs font-bold text-emerald-400 font-code bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">98.80%</span>
                </div>
                <h5 className="text-sm font-bold text-white mb-1">Mahatma Gandhi Govt. School</h5>
                <p className="text-xs text-slate-400">Sikrai, Dausa · 2021</p>
              </div>

              <div className="glass-panel rounded-2xl p-5 border-white/10 hover:border-blue-500/40 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono text-slate-400 uppercase">Class X (Secondary)</span>
                  <span className="text-xs font-bold text-emerald-400 font-code bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">90.00%</span>
                </div>
                <h5 className="text-sm font-bold text-white mb-1">Genius Public Sr. Sec. School</h5>
                <p className="text-xs text-slate-400">Manpur, Dausa · 2019</p>
              </div>
            </div>

          </div>

          {/* Column 2: Certifications & Honours (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-6">
              <Trophy className="w-5 h-5 text-amber-400" />
              Certifications & Honours
            </h3>

            {/* Oracle Certification Highlight Card */}
            <div 
              onClick={triggerConfetti}
              className="glass-panel rounded-3xl p-6 sm:p-7 border-cyan-500/30 hover:border-cyan-400 transition-all relative overflow-hidden group cursor-pointer shadow-xl shadow-cyan-500/5 hover:shadow-cyan-500/15"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                  <Sparkles className="w-3 h-3" />
                  Verified Credential
                </span>
              </div>

              <h4 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                Oracle Cloud Infrastructure (OCI)
              </h4>
              <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2 font-mono">
                2025 Certified Data Science Professional
              </p>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Demonstrated expert proficiency in configuring OCI Data Science environments, distributed ML pipelines, model lifecycle management, and cloud infrastructure governance.
              </p>
              <p className="text-[11px] text-slate-400 italic">
                * Click card to celebrate credential milestone! 🎉
              </p>
            </div>

            {/* SIH Finalist */}
            <div className="glass-panel rounded-2xl p-5 border-white/10 hover:border-amber-500/40 transition-all flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-white mb-0.5">Smart India Hackathon (SIH)</h5>
                <p className="text-xs text-amber-400 font-medium mb-1">Prelims Finalist & Consolation Prize</p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Engineered and presented an innovative tech-based algorithmic solution to solve real-world societal challenges.
                </p>
              </div>
            </div>

            {/* Coordinator Renaissance */}
            <div className="glass-panel rounded-2xl p-5 border-white/10 hover:border-purple-500/40 transition-all flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-white mb-0.5">Coordinator, Renaissance Fest</h5>
                <p className="text-xs text-purple-400 font-medium mb-1">CODE ZEAL Event Head</p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Directed end-to-end event operations and technical problem sets, steering participation of 100+ collegiate developers.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
