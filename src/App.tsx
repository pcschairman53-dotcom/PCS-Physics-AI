import { useState } from 'react';
import { Header } from './components/Header';
import { FormulaBackground } from './components/FormulaBackground';
import { DashboardOverview } from './components/DashboardOverview';
import { AiAssistant } from './components/AiAssistant';
import { SimLab } from './components/SimLab';
import { FormulaSolver } from './components/FormulaSolver';
import { QuizDashboard } from './components/QuizDashboard';

function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [userStats, setUserStats] = useState({
    xp: 1250,
    level: 2,
    streak: 5,
    quizzesCompleted: 4,
    simsExplored: 3,
  });

  // Handle simulation explored rewards
  const handleSimExplored = () => {
    setUserStats((prev) => {
      const nextSimsCount = prev.simsExplored + 1;
      const xpGain = 25; // reward for exploring
      const nextXp = prev.xp + xpGain;
      const nextLevel = Math.floor(nextXp / 1000) + 1;

      return {
        ...prev,
        simsExplored: nextSimsCount,
        xp: nextXp,
        level: nextLevel,
      };
    });
  };

  // Handle quiz completion rewards
  const handleQuizCompleted = (xpEarned: number) => {
    setUserStats((prev) => {
      const nextQuizzesCount = prev.quizzesCompleted + 1;
      const nextXp = prev.xp + xpEarned;
      const nextLevel = Math.floor(nextXp / 1000) + 1;

      return {
        ...prev,
        quizzesCompleted: nextQuizzesCount,
        xp: nextXp,
        level: nextLevel,
      };
    });
  };

  return (
    <div className="relative min-h-screen text-slate-100 flex flex-col font-sans overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Canvas background with drifting physics equations */}
      <FormulaBackground />

      {/* Futuristic Floating Navigation Bar */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} userStats={userStats} />

      {/* Main Content Area */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {activeTab === 'dashboard' && (
          <DashboardOverview setActiveTab={setActiveTab} userStats={userStats} />
        )}
        {activeTab === 'assistant' && (
          <AiAssistant onSimExplored={handleSimExplored} />
        )}
        {activeTab === 'simlab' && (
          <SimLab onSimExplored={handleSimExplored} />
        )}
        {activeTab === 'formulas' && (
          <FormulaSolver />
        )}
        {activeTab === 'quizzes' && (
          <QuizDashboard onQuizCompleted={handleQuizCompleted} />
        )}
      </main>

      {/* Footer */}
      <footer className="w-full py-6 mt-12 border-t border-slate-900 bg-slate-950/40 backdrop-blur-md relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">PCS PHYSICS AI</span>
            <span className="text-xs text-slate-500 font-mono">| © {new Date().getFullYear()} All Rights Reserved</span>
          </div>
          <div className="flex gap-4 text-xs font-mono text-slate-500">
            <span className="hover:text-cyan-400 cursor-pointer transition-colors">Quantum Mechanics Core v4.2</span>
            <span>•</span>
            <span className="hover:text-purple-400 cursor-pointer transition-colors">Academic Sandbox telemetry active</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
