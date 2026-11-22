import React, { useState } from 'react';
import { 
  ExternalLink, 
  FolderGit2, 
  Code2, 
  Cpu, 
  BarChart3, 
  CloudSun, 
  ShieldCheck, 
  TerminalSquare,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { Github } from './Icons';

const projects = [
  {
    id: 'chess-engine',
    title: 'AI Chess Engine with Minimax & Alpha-Beta',
    description: 'Autonomous AI chess engine implementing recursive Minimax depth traversal, Alpha-Beta pruning branch optimization, and heuristic board evaluations with a dedicated GUI.',
    repoUrl: 'https://github.com/ashy6328/chess-engine',
    category: 'AI & Algorithmic Systems',
    gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    borderColor: 'group-hover:border-amber-500/40',
    icon: Cpu,
    tags: ['Python', 'Minimax Algorithm', 'Alpha-Beta Pruning', 'Board Evaluation', 'Pygame GUI'],
    metrics: [
      { label: 'Evaluation Depth', val: '5+ Ply Depth' },
      { label: 'Pruning Speedup', val: '~75% Cutoffs' },
      { label: 'Language Core', val: 'Python & C++' },
    ],
    features: [
      'Recursive Minimax algorithm optimized with Alpha-Beta heuristic pruning',
      'Material balance and positional piece-square evaluation tables',
      'Interactive board UI with valid move highlighting and game state tracking'
    ]
  },
  {
    id: 'loan-default',
    title: 'Loan Default Prediction & Risk Assessment System',
    description: 'End-to-end Machine Learning pipeline predicting borrower default probability using feature engineering, XGBoost & Scikit-learn pipelines, and interactive Streamlit UI.',
    repoUrl: 'https://github.com/ashy6328/loan-default-prediction',
    category: 'Data Science & Machine Learning',
    gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    borderColor: 'group-hover:border-cyan-500/40',
    icon: BarChart3,
    tags: ['Python', 'Scikit-Learn', 'XGBoost', 'Streamlit', 'Pandas', 'Joblib'],
    metrics: [
      { label: 'Model Pipeline', val: 'Scikit & XGBoost' },
      { label: 'Persistence', val: 'Joblib Serialized' },
      { label: 'Deployment', val: 'Streamlit App' },
    ],
    features: [
      'Data cleaning, missing value imputation, and correlation feature engineering',
      'Comparative training with Logistic Regression, Random Forest, and XGBoost',
      'Interactive risk evaluation dashboard estimating default risk percentage'
    ]
  },
  {
    id: 'weather-app',
    title: 'Dynamic Geolocation Weather Forecast Platform',
    description: 'Real-time asynchronous weather application using modern JavaScript, HTML5 Geolocation, and OpenWeatherMap APIs to deliver live atmospheric metrics and forecasts.',
    repoUrl: 'https://github.com/ashy6328/weatherAppProject',
    category: 'Front-End Web Engineering',
    gradient: 'from-blue-500/20 via-sky-500/10 to-transparent',
    borderColor: 'group-hover:border-blue-500/40',
    icon: CloudSun,
    tags: ['JavaScript (ES6+)', 'OpenWeather API', 'Geolocation API', 'CSS3 Glassmorphism'],
    metrics: [
      { label: 'API Integration', val: 'OpenWeather REST' },
      { label: 'Location Tracking', val: 'HTML5 Geo' },
      { label: 'State Sync', val: 'Dynamic DOM' },
    ],
    features: [
      'Live coordinates fetching and automated local city weather synchronization',
      'Search functionality for global cities with wind speed, humidity & temperature telemetry',
      'Sleek responsive interface with dynamic weather icon mappings'
    ]
  },
  {
    id: 'reverse-engineering',
    title: 'Agentic Reverse Engineering & Binary Inspection',
    description: 'Automated framework to reverse-engineer application behavior, deconstruct runtime components, and inspect native binary control flows using agentic workflows.',
    repoUrl: 'https://github.com/ashy6328/Reverse_engineering_Repo',
    category: 'Systems & Security',
    gradient: 'from-purple-500/20 via-pink-500/10 to-transparent',
    borderColor: 'group-hover:border-purple-500/40',
    icon: TerminalSquare,
    tags: ['TypeScript', 'Reverse Engineering', 'Binary Analysis', 'Agent Automation'],
    metrics: [
      { label: 'Target Scope', val: 'Binaries to Apps' },
      { label: 'Execution', val: 'Agentic Pipeline' },
      { label: 'Language', val: 'TypeScript' },
    ],
    features: [
      'Automated analysis of application behavior and internal module communication',
      'Disassembly and flow extraction for native runtime binaries',
      'Scriptable orchestration for inspecting software architectures'
    ]
  },
  {
    id: 'signature-recognition',
    title: 'Behavioral Biometric Signature Recognition',
    description: 'Biometric verification model utilizing image processing, contour stroke feature extraction, and machine learning to distinguish authentic signatures from forgeries.',
    repoUrl: 'https://github.com/ashy6328/Signature-recognition',
    category: 'Computer Vision & AI',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    borderColor: 'group-hover:border-emerald-500/40',
    icon: ShieldCheck,
    tags: ['Python', 'Computer Vision', 'Biometrics', 'Feature Extraction', 'ML Classifiers'],
    metrics: [
      { label: 'Biometric Type', val: 'Behavioral Signature' },
      { label: 'Feature Extraction', val: 'Stroke & Geometry' },
      { label: 'Domain', val: 'Fraud Detection' },
    ],
    features: [
      'Image preprocessing with thresholding, noise reduction, and boundary contours',
      'Extraction of geometric invariants, stroke density, and spatial aspect ratios',
      'Classifier verification validating genuine versus forged samples'
    ]
  }
];

export default function ProjectShowcase() {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'AI & Algorithmic Systems', label: 'AI & Algorithms' },
    { id: 'Data Science & Machine Learning', label: 'ML & Data Science' },
    { id: 'Front-End Web Engineering', label: 'Web Applications' },
    { id: 'Systems & Security', label: 'Systems & Security' },
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <FolderGit2 className="w-4 h-4" />
              Verified GitHub Repositories
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Featured Engineering Projects
            </h2>
            <p className="mt-3 text-slate-400 text-base max-w-2xl">
              Production-grade codebases, algorithmic implementations, and machine learning pipelines built and published on GitHub.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  filter === c.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                    : 'glass-panel text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {filteredProjects.map((project) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                className={`group glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between border-white/10 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 relative overflow-hidden`}
              >
                {/* Ambient Card Glow */}
                <div className={`absolute top-0 right-0 w-80 h-80 bg-gradient-to-br ${project.gradient} rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 opacity-60 group-hover:opacity-100 transition-opacity`} />

                <div className="relative z-10">
                  {/* Category & GitHub Link */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-800/80 text-cyan-300 border border-slate-700/60">
                      <Icon className="w-3.5 h-3.5 text-cyan-400" />
                      {project.category}
                    </span>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors group/link bg-white/5 hover:bg-white/10 px-3 py-1 rounded-xl border border-white/5"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>ashy6328/{project.id}</span>
                      <ArrowUpRight className="w-3 h-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Key Metrics / Highlights */}
                  <div className="grid grid-cols-3 gap-2.5 p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 mb-6">
                    {project.metrics.map((m, idx) => (
                      <div key={idx} className="text-center sm:text-left">
                        <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400">{m.label}</p>
                        <p className="text-xs font-bold text-white truncate font-code">{m.val}</p>
                      </div>
                    ))}
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-2 mb-6">
                    {project.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Tags & Actions */}
                <div className="relative z-10 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/5 text-slate-300 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500 hover:to-blue-600 text-cyan-300 hover:text-white text-xs font-semibold border border-cyan-500/30 hover:border-transparent transition-all shadow-sm"
                  >
                    View Code on GitHub
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
