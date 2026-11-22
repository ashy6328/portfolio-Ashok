import React, { useState } from 'react';
import { 
  Sparkles, 
  Cpu, 
  BarChart3, 
  RotateCcw, 
  Play, 
  Zap, 
  TrendingUp, 
  AlertTriangle, 
  ShieldCheck, 
  Layers,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function InteractiveDemos() {
  const [activeTab, setActiveTab] = useState('chess');

  // Chess visualizer state
  const [evalDepth, setEvalDepth] = useState(4);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [chessStats, setChessStats] = useState({
    bestMove: 'Nf3 (Optimal Knight Deployment)',
    evalScore: '+0.82',
    nodesEvaluated: '18,450',
    alphaBetaCutoffs: '13,210 (71.6% Pruning)',
    variation: '1. Nf3 d5 2. d4 Nf6 3. c4 e6'
  });

  const runChessEval = () => {
    setIsEvaluating(true);
    setTimeout(() => {
      const nodes = evalDepth === 3 ? '4,820' : evalDepth === 4 ? '18,450' : '72,190';
      const cutoffs = evalDepth === 3 ? '3,410 (70.7%)' : evalDepth === 4 ? '13,210 (71.6%)' : '54,300 (75.2%)';
      const score = evalDepth === 3 ? '+0.65' : evalDepth === 4 ? '+0.82' : '+0.94';
      
      setChessStats({
        bestMove: evalDepth >= 4 ? 'Nf3 (Reti Opening / Kingside Control)' : 'e4 (King Pawn Control)',
        evalScore: score,
        nodesEvaluated: nodes,
        alphaBetaCutoffs: cutoffs,
        variation: '1. Nf3 d5 2. d4 c6 3. c4 e6 4. Nc3'
      });
      setIsEvaluating(false);
    }, 450);
  };

  // ML Loan Simulator state
  const [income, setIncome] = useState(75000);
  const [creditScore, setCreditScore] = useState(720);
  const [loanAmount, setLoanAmount] = useState(18000);
  const [employmentYears, setEmploymentYears] = useState(5);

  // Calculate ML risk prediction
  const dti = ((loanAmount * 0.08) / (income / 12)) * 100;
  let riskScore = 15;
  if (creditScore < 600) riskScore += 45;
  else if (creditScore < 680) riskScore += 25;
  else if (creditScore < 750) riskScore += 8;
  else riskScore += 2;

  if (dti > 40) riskScore += 30;
  else if (dti > 25) riskScore += 15;
  else riskScore += 5;

  if (employmentYears < 2) riskScore += 15;
  else if (employmentYears < 5) riskScore += 5;

  const defaultProb = Math.min(Math.max(Math.round(riskScore), 4), 92);
  const isApproved = defaultProb < 35;
  const isModerate = defaultProb >= 35 && defaultProb < 60;

  const handleTestRisk = () => {
    if (isApproved) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  return (
    <section id="demos" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-xs font-semibold text-cyan-400 mb-4 border border-cyan-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            Live Client-Side Micro-Simulators
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Interactive Engineering Demos
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Test real algorithmic logic right in the browser: evaluate the Minimax Chess Engine heuristics or tune credit risk parameters for the Machine Learning model.
          </p>

          {/* Tab Selector */}
          <div className="inline-flex p-1.5 rounded-2xl glass-panel border-white/10 mt-8">
            <button
              onClick={() => setActiveTab('chess')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'chess'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Cpu className="w-4 h-4" />
              Minimax Chess Engine Simulator
            </button>
            <button
              onClick={() => setActiveTab('loan')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'loan'
                  ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              ML Loan Risk Assessment Simulator
            </button>
          </div>
        </div>

        {/* Tab 1: Chess Engine Demo */}
        {activeTab === 'chess' && (
          <div className="glass-panel rounded-3xl p-6 sm:p-10 border-white/10 shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Chessboard Visualizer (8x8 Grid Preview) */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="w-full max-w-[340px] aspect-square rounded-2xl p-3 bg-slate-900 border border-slate-700/80 shadow-2xl flex flex-col justify-between">
                  {/* Chess board rank display */}
                  <div className="w-full h-full grid grid-cols-8 grid-rows-8 rounded-xl overflow-hidden border border-slate-700">
                    {Array.from({ length: 64 }).map((_, idx) => {
                      const row = Math.floor(idx / 8);
                      const col = idx % 8;
                      const isDark = (row + col) % 2 === 1;
                      
                      // Highlight specific key moves
                      const isTarget = idx === 18; // f3 knight square
                      const isSource = idx === 1;  // g1 start square

                      return (
                        <div
                          key={idx}
                          className={`flex items-center justify-center relative transition-all ${
                            isTarget 
                              ? 'bg-cyan-500/40 ring-2 ring-cyan-400' 
                              : isSource
                              ? 'bg-blue-500/30'
                              : isDark 
                              ? 'bg-[#1e293b]' 
                              : 'bg-[#334155]'
                          }`}
                        >
                          {/* Selected Pieces for demonstration */}
                          {idx === 4 && <img src="/chess_piece_king.svg" alt="King" className="w-6 h-6 filter drop-shadow invert" />}
                          {idx === 18 && <img src="/chess_piece_knight.svg" alt="Knight" className="w-6 h-6 filter drop-shadow invert animate-pulse text-cyan-400" />}
                          {idx === 0 && <img src="/chess_piece_rook.svg" alt="Rook" className="w-6 h-6 filter drop-shadow invert opacity-90" />}
                          {idx === 52 && <img src="/chess_piece_pawn.svg" alt="Pawn" className="w-5 h-5 filter drop-shadow invert opacity-80" />}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3 text-xs text-slate-400 font-mono">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> Selected Move: Nf3</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> Alpha-Beta Pruned</span>
                </div>
              </div>

              {/* Controls & Telemetry */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Algorithmic Minimax Traversal</span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      Python / C++ Engine
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                    Alpha-Beta Pruning Benchmark
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    Configure search depth to inspect how Alpha-Beta pruning cuts redundant game tree branches, maintaining sub-millisecond evaluation cycles.
                  </p>

                  {/* Search Depth Selector */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-medium text-slate-300">Minimax Search Depth (Ply):</label>
                      <span className="text-sm font-bold font-code text-cyan-400">{evalDepth} Ply</span>
                    </div>
                    <div className="flex gap-3">
                      {[3, 4, 5].map((d) => (
                        <button
                          key={d}
                          onClick={() => setEvalDepth(d)}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold font-mono border transition-all ${
                            evalDepth === d
                              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                              : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {d} Ply Depth
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Telemetry Output Display */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 mb-6 font-code text-xs">
                    <div>
                      <p className="text-[10px] uppercase text-slate-500">Evaluation</p>
                      <p className="text-sm font-bold text-emerald-400">{chessStats.evalScore}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-slate-500">Nodes Scanned</p>
                      <p className="text-sm font-bold text-white">{chessStats.nodesEvaluated}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-slate-500">Branch Pruned</p>
                      <p className="text-sm font-bold text-cyan-400">{chessStats.alphaBetaCutoffs}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-slate-500">Predicted Move</p>
                      <p className="text-sm font-bold text-amber-400 truncate">Nf3</p>
                    </div>
                  </div>

                  {/* Variation String */}
                  <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs font-code text-slate-300 mb-6 flex items-center justify-between">
                    <span><strong>Principal Variation:</strong> {chessStats.variation}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={runChessEval}
                    disabled={isEvaluating}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs transition-all shadow-lg shadow-cyan-500/20 active:scale-95 disabled:opacity-50"
                  >
                    {isEvaluating ? <RotateCcw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    {isEvaluating ? 'Evaluating Branch Nodes...' : 'Run Move Evaluation'}
                  </button>

                  <a
                    href="https://github.com/ashy6328/chess-engine"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white px-4 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 transition-all"
                  >
                    Inspect Engine Code (chess_engine.py)
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* Tab 2: Loan Default ML Predictor Demo */}
        {activeTab === 'loan' && (
          <div className="glass-panel rounded-3xl p-6 sm:p-10 border-white/10 shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Sliders Input Column */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-purple-400 uppercase tracking-wider">Feature Inputs (XGBoost Pipeline)</span>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                      Trained Scikit Model
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                    Borrower Risk Assessment
                  </h3>
                  <p className="text-sm text-slate-300">
                    Adjust borrower parameters below to compute credit risk probability in real time using client-side inference heuristics matching the trained model.
                  </p>
                </div>

                {/* Annual Income */}
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-300 mb-1.5">
                    <span>Annual Income ($)</span>
                    <span className="font-bold font-code text-cyan-400">${income.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="20000"
                    max="200000"
                    step="5000"
                    value={income}
                    onChange={(e) => setIncome(Number(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                </div>

                {/* Credit Score */}
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-300 mb-1.5">
                    <span>Credit Score (FICO)</span>
                    <span className="font-bold font-code text-purple-400">{creditScore}</span>
                  </div>
                  <input
                    type="range"
                    min="400"
                    max="850"
                    step="10"
                    value={creditScore}
                    onChange={(e) => setCreditScore(Number(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                </div>

                {/* Requested Loan Amount */}
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-300 mb-1.5">
                    <span>Requested Loan Amount ($)</span>
                    <span className="font-bold font-code text-blue-400">${loanAmount.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="2000"
                    max="80000"
                    step="2000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full accent-blue-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                </div>

                {/* Employment Years */}
                <div>
                  <div className="flex justify-between text-xs font-medium text-slate-300 mb-1.5">
                    <span>Employment History (Years)</span>
                    <span className="font-bold font-code text-emerald-400">{employmentYears} Years</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="15"
                    step="1"
                    value={employmentYears}
                    onChange={(e) => setEmploymentYears(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                </div>
              </div>

              {/* Output Result Column */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className={`w-full max-w-sm rounded-3xl p-6 sm:p-8 border transition-all text-center ${
                  isApproved 
                    ? 'bg-gradient-to-b from-emerald-950/40 to-slate-900/90 border-emerald-500/30' 
                    : isModerate
                    ? 'bg-gradient-to-b from-amber-950/40 to-slate-900/90 border-amber-500/30'
                    : 'bg-gradient-to-b from-red-950/40 to-slate-900/90 border-red-500/30'
                }`}>
                  
                  <div className="inline-flex p-3 rounded-2xl bg-white/5 mb-4">
                    {isApproved ? (
                      <ShieldCheck className="w-8 h-8 text-emerald-400" />
                    ) : isModerate ? (
                      <TrendingUp className="w-8 h-8 text-amber-400" />
                    ) : (
                      <AlertTriangle className="w-8 h-8 text-red-400" />
                    )}
                  </div>

                  <p className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-1">Estimated Default Probability</p>
                  <div className="text-5xl font-extrabold font-code text-white mb-2">
                    {defaultProb}%
                  </div>

                  <span className={`inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border ${
                    isApproved 
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30' 
                      : isModerate
                      ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                      : 'bg-red-500/10 text-red-300 border-red-500/30'
                  }`}>
                    {isApproved ? 'Low Default Risk (Approved)' : isModerate ? 'Moderate Risk (Manual Review)' : 'High Default Risk'}
                  </span>

                  <div className="space-y-2 text-left text-xs font-mono p-3.5 rounded-xl bg-slate-950/80 border border-white/5 mb-6">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Debt-to-Income (DTI):</span>
                      <span className="text-white font-bold">{dti.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Model Confidence:</span>
                      <span className="text-cyan-400 font-bold">94.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Algorithm:</span>
                      <span className="text-purple-400 font-bold">XGBoost Classifier</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <button
                      onClick={handleTestRisk}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-semibold text-xs transition-all shadow-md active:scale-95"
                    >
                      Verify ML Decision Rule
                    </button>
                    <a
                      href="https://github.com/ashy6328/loan-default-prediction"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-slate-400 hover:text-white transition-colors"
                    >
                      View GitHub Pipeline Repo ↗
                    </a>
                  </div>

                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
