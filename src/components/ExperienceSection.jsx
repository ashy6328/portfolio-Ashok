import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, ArrowUpRight, Network, Binary } from 'lucide-react';

const experiences = [
  {
    role: 'EDI Trainee',
    company: 'Programmers.io',
    period: 'Present',
    location: 'Jaipur, India',
    type: 'Traineeship',
    badgeColor: 'border-cyan-500/30 text-cyan-300 bg-cyan-500/10',
    description: 'Working extensively on enterprise Electronic Data Interchange (EDI) systems, automated B2B transaction pipelines, and document schema transformations.',
    highlights: [
      'Specialized in Electronic Data Interchange (EDI) standards (ANSI X12 / EDIFACT) and core B2B transaction flows including 850 (Purchase Orders), 810 (Invoices), and 856 (Advance Ship Notices).',
      'Assisted in data mapping, document validation, and schema transformations to ensure end-to-end data integrity across disparate client enterprise systems.',
      'Monitored secure data transmission protocols (AS2, SFTP, FTP) and analyzed trading partner transaction logs to quickly resolve translation and syntax errors.'
    ],
    skills: ['EDI ANSI X12', 'EDIFACT', 'B2B Integration', 'Schema Mapping', 'AS2 / SFTP', 'Data Validation']
  },
  {
    role: 'Data Science with Machine Learning & AI Intern',
    company: 'Upflairs Pvt. Ltd.',
    period: 'July 2024 – Sept 2024',
    location: 'Jaipur, India',
    type: 'Internship',
    badgeColor: 'border-purple-500/30 text-purple-300 bg-purple-500/10',
    description: 'Immersive training and development in core machine learning architectures, statistical data modeling, and predictive analytics on real-world datasets.',
    highlights: [
      'Engineered supervised and unsupervised machine learning models with Python, Pandas, NumPy, and Scikit-learn.',
      'Implemented data preprocessing, outlier removal, cross-validation, and feature scaling pipelines to optimize model accuracy.',
      'Constructed data visualization dashboards and evaluated model performance using ROC-AUC, confusion matrices, and F1 metrics.'
    ],
    skills: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Feature Engineering', 'Data Visualization']
  },
  {
    role: 'Front-End Web Development Intern',
    company: 'Upflairs Pvt. Ltd.',
    period: 'July 2023 – Aug 2023',
    location: 'Jaipur, India',
    type: 'Internship',
    badgeColor: 'border-blue-500/30 text-blue-300 bg-blue-500/10',
    description: 'Designed and deployed responsive web interfaces, learning clean modular design principles, modern DOM manipulation, and collaborative Git version control.',
    highlights: [
      'Built fully responsive, mobile-optimized web applications with modern HTML5, CSS3, JavaScript (ES6+), and Bootstrap.',
      'Integrated asynchronous REST APIs and implemented responsive interactive UI components with fluid navigation.',
      'Mastered Git and GitHub collaborative branching, pull requests, and version control workflows.'
    ],
    skills: ['HTML5 / CSS3', 'JavaScript (ES6+)', 'Bootstrap', 'Git & GitHub', 'REST APIs', 'Responsive Design']
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-xs font-semibold text-cyan-400 mb-4 border border-cyan-500/30">
            <Briefcase className="w-3.5 h-3.5" />
            Professional Journey
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Work Experience & Traineeships
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Hands-on enterprise experience in enterprise B2B integration (EDI), scalable data science, and modern web software development.
          </p>
        </div>

        {/* Timeline Cards */}
        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-3xl p-6 sm:p-8 border-white/10 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 relative overflow-hidden group"
            >
              {/* Subtle Ambient Background Gradient */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/10 transition-colors" />

              <div className="relative z-10">
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {exp.role}
                      </h3>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${exp.badgeColor}`}>
                        {exp.company}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Role Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Highlights List */}
                <ul className="space-y-3 mb-6">
                  {exp.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 mt-1.5 shrink-0 shadow-sm shadow-cyan-400/50" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills Chips */}
                <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 text-slate-300 border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
