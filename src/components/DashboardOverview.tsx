import React from 'react';
import { ArrowRight, Brain, Sparkles, Award, BookOpen, Activity, Zap, Play, ChevronRight, CheckCircle } from 'lucide-react';

interface DashboardOverviewProps {
  setActiveTab: (tab: string) => void;
  userStats: {
    xp: number;
    level: number;
    streak: number;
    quizzesCompleted: number;
    simsExplored: number;
  };
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ setActiveTab, userStats }) => {
  // Topics list with progress
  const topics = [
    { id: 'mech', name: 'Classical Mechanics', progress: 85, color: 'from-cyan-500 to-blue-500', count: '12/15 Completed', level: 'Intermediate' },
    { id: 'em', name: 'Electromagnetism', progress: 60, color: 'from-purple-500 to-pink-500', count: '9/15 Completed', level: 'Intermediate' },
    { id: 'thermo', name: 'Thermodynamics', progress: 40, color: 'from-orange-500 to-amber-500', count: '6/15 Completed', level: 'Beginner' },
    { id: 'quantum', name: 'Quantum Physics', progress: 20, color: 'from-emerald-500 to-teal-500', count: '3/15 Completed', level: 'Advanced' },
  ];

  // Quick simulation triggers
  const featuredSims = [
    {
      title: 'Projectile Trajectory Lab',
      desc: 'Analyze air drag, launch angles, and gravitational effects on 2D projectiles.',
      category: 'Mechanics',
      difficulty: 'Easy',
      xp: '+100 XP',
    },
    {
      title: 'Electrostatic Field Lines',
      desc: 'Plot positive & negative charges to map complex field lines and electric potential vectors.',
      category: 'Electromagnetism',
      difficulty: 'Medium',
      xp: '+150 XP',
    },
    {
      title: 'Double Slit Wave Interference',
      desc: 'Simulate laser diffraction, slit spacing, and interference patterns on physical screens.',
      category: 'Wave Optics',
      difficulty: 'Hard',
      xp: '+200 XP',
    },
  ];

  const recentActivities = [
    { text: 'Completed Kinematics Quiz with 100% score', time: '2 hours ago', icon: Award, color: 'text-emerald-400 bg-emerald-950/40 border-emerald-800' },
    { text: 'Explored Simple Harmonic Pendulum Simulation', time: 'Yesterday', icon: Activity, color: 'text-cyan-400 bg-cyan-950/40 border-cyan-800' },
    { text: 'Solved for Gravitational Attraction using Formula Solver', time: '2 days ago', icon: Zap, color: 'text-purple-400 bg-purple-950/40 border-purple-800' },
  ];

  // Calculate percentage to next level (1000 XP per level)
  const xpInCurrentLevel = userStats.xp % 1000;
  const xpPercentage = (xpInCurrentLevel / 1000) * 100;
  const xpNeeded = 1000 - xpInCurrentLevel;

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/40 p-8 md:p-12 backdrop-blur-md">
        {/* Glow Effects */}
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-[100px]"></div>
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-purple-500/10 blur-[100px]"></div>

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center space-x-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-3.5 py-1.5 text-xs font-semibold text-cyan-400 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span>Quantum Engine v4.2 Active</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Master Physics with <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Quantum Intelligence
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Welcome back to your physics dashboard. Solve complex problems with our step-by-step AI Solver, run interactive real-time particle simulations, and prepare for exams.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={() => setActiveTab('assistant')}
              className="group flex items-center justify-center space-x-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition-all duration-200 hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Brain className="h-4 w-4 text-white" />
              <span>Launch AI Physics Assistant</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => setActiveTab('simlab')}
              className="flex items-center justify-center space-x-2 rounded-xl border border-slate-700 bg-slate-900/60 hover:bg-slate-900 px-6 py-3.5 text-sm font-bold text-slate-200 hover:text-white transition-all duration-200 hover:border-slate-600"
            >
              <Sparkles className="h-4 w-4 text-purple-400" />
              <span>Explore Interactive Labs</span>
            </button>
          </div>
        </div>

        {/* Floating dashboard elements illustration */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:block w-72 h-72 border border-slate-800/60 bg-slate-950/40 rounded-2xl p-6 backdrop-blur-xl">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-cyan-400">SIMULATION ENGINE</span>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
            </div>
            {/* mini pendulum mockup */}
            <div className="h-28 border border-slate-800/80 bg-slate-900/50 rounded-xl relative overflow-hidden flex items-center justify-center">
              <div className="absolute top-2 w-16 h-1 bg-slate-700 rounded-full"></div>
              {/* pendulum line and bob */}
              <div className="absolute top-3 w-0.5 h-16 bg-cyan-400 origin-top rotate-[25deg] animate-[swing_3s_ease-in-out_infinite]">
                <div className="absolute bottom-0 -left-1.5 w-3.5 h-3.5 rounded-full bg-purple-500 shadow-md shadow-purple-500/50"></div>
              </div>
              <span className="absolute bottom-2 right-3 text-[10px] font-mono text-slate-500">θ = 25.0°</span>
            </div>
            {/* mini telemetry */}
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>Velocity</span>
                <span className="text-cyan-400">1.42 m/s</span>
              </div>
              <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-400 rounded-full w-2/3"></div>
              </div>
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>Potential Energy</span>
                <span className="text-purple-400">0.84 J</span>
              </div>
              <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                <div className="h-full bg-purple-400 rounded-full w-1/3"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid of Stats and Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Progress & Level */}
        <div className="lg:col-span-2 space-y-8">
          {/* Learning Progress Section */}
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/20 p-6 backdrop-blur-md">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white">Your Physics Progress</h2>
                <p className="text-xs text-slate-400">Track your progress across specialized physics domains</p>
              </div>
              <button
                onClick={() => setActiveTab('quizzes')}
                className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center space-x-1 transition-colors"
              >
                <span>Take a Quiz</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topics.map((topic) => (
                <div
                  key={topic.id}
                  className="p-4 rounded-xl border border-slate-800 bg-slate-950/40 space-y-3 hover:border-slate-700 transition-colors duration-200"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-slate-200 text-sm">{topic.name}</h3>
                      <span className="text-[10px] text-slate-500 font-mono">{topic.count}</span>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                      topic.level === 'Advanced' 
                        ? 'text-purple-400 bg-purple-950/20 border-purple-800/40' 
                        : topic.level === 'Intermediate'
                        ? 'text-cyan-400 bg-cyan-950/20 border-cyan-800/40'
                        : 'text-amber-400 bg-amber-950/20 border-amber-800/40'
                    }`}>
                      {topic.level}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">Mastery</span>
                      <span className="text-white font-bold">{topic.progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${topic.color} rounded-full transition-all duration-500`}
                        style={{ width: `${topic.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Simulations */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Recommended Simulation Labs</h2>
                <p className="text-xs text-slate-400">Interact with live dynamic environments to build deep intuition</p>
              </div>
              <button
                onClick={() => setActiveTab('simlab')}
                className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center space-x-1 transition-colors"
              >
                <span>View All Labs</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {featuredSims.map((sim, index) => (
                <div
                  key={index}
                  onClick={() => setActiveTab('simlab')}
                  className="group relative cursor-pointer overflow-hidden rounded-xl border border-slate-800 bg-slate-950/40 p-5 transition-all duration-200 hover:border-slate-700 hover:bg-slate-900/30 hover:-translate-y-1"
                >
                  <div className="absolute top-0 right-0 h-16 w-16 bg-cyan-500/5 rounded-bl-full group-hover:bg-cyan-500/10 transition-colors"></div>
                  <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest block mb-2">
                    {sim.category}
                  </span>
                  <h3 className="font-bold text-slate-200 text-sm group-hover:text-white transition-colors">
                    {sim.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1.5 line-clamp-3 leading-relaxed">
                    {sim.desc}
                  </p>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/60">
                    <span className="text-[10px] font-mono text-slate-500">Diff: {sim.difficulty}</span>
                    <span className="text-xs font-bold font-mono text-purple-400">{sim.xp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Profile Stats & Recent Activity */}
        <div className="space-y-8">
          {/* Gamified Level & XP Card */}
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/20 p-6 backdrop-blur-md space-y-6">
            <h2 className="text-lg font-bold text-white">Quantum Progress</h2>

            <div className="flex items-center space-x-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-500 to-cyan-500 p-[1.5px] shadow-lg shadow-purple-500/20">
                <div className="flex h-full w-full flex-col items-center justify-center rounded-[14px] bg-slate-950 font-mono">
                  <span className="text-[10px] text-slate-500 font-bold leading-none">LVL</span>
                  <span className="text-2xl font-black text-white leading-none mt-0.5">{userStats.level}</span>
                </div>
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="font-bold text-slate-200 text-sm">Quantum Pioneer</h3>
                <p className="text-xs text-slate-400 font-mono">
                  {userStats.xp} Total XP
                </p>
                <p className="text-[10px] text-slate-500 font-mono">
                  {xpNeeded} XP to Level {userStats.level + 1}
                </p>
              </div>
            </div>

            {/* Level progress bar */}
            <div className="space-y-1.5">
              <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden p-[1px] border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${xpPercentage}%` }}
                ></div>
              </div>
            </div>

            {/* Detailed Stats Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 text-center">
                <span className="text-xs text-slate-500 block">Quizzes Solved</span>
                <span className="text-lg font-bold font-mono text-cyan-400">{userStats.quizzesCompleted}</span>
              </div>
              <div className="p-3 rounded-xl border border-slate-800 bg-slate-950/40 text-center">
                <span className="text-xs text-slate-500 block">Labs Explored</span>
                <span className="text-lg font-bold font-mono text-purple-400">{userStats.simsExplored}</span>
              </div>
            </div>
          </div>

          {/* Recent Activity Log */}
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/20 p-6 backdrop-blur-md space-y-4">
            <div>
              <h2 className="text-lg font-bold text-white">Recent Activity</h2>
              <p className="text-xs text-slate-400">Your recent study telemetry logs</p>
            </div>

            <div className="space-y-3">
              {recentActivities.map((act, index) => {
                const Icon = act.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-3 rounded-xl border border-slate-800 bg-slate-950/20"
                  >
                    <div className={`p-1.5 rounded-lg border ${act.color} mt-0.5 shrink-0`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-medium text-slate-300 leading-tight">
                        {act.text}
                      </p>
                      <span className="text-[10px] text-slate-500 font-mono block">
                        {act.time}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Formula Solver Card */}
          <div
            onClick={() => setActiveTab('formulas')}
            className="group cursor-pointer rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-950 to-slate-900 p-5 transition-all duration-200 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="font-bold text-white text-sm group-hover:text-cyan-400 transition-colors flex items-center space-x-1.5">
                  <Zap className="h-4 w-4 text-cyan-400 shrink-0" />
                  <span>Instant Formula Solver</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Input values to solve any classic physics equation step-by-step.
                </p>
              </div>
              <ChevronRight className="h-5 w-5 text-slate-500 group-hover:text-cyan-400 transition-colors shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
