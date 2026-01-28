
import React, { useMemo } from 'react';
import type { Goal } from '../types';
import Header from './Header';
import ProgressBar from './ProgressBar';

interface AnalyticsViewProps {
  goals: Goal[];
}

const AnalyticsView: React.FC<AnalyticsViewProps> = ({ goals }) => {
  const stats = useMemo(() => {
    const allTasks = goals.flatMap(g => g.phases.flatMap(p => p.tasks));
    const completed = allTasks.filter(t => t.completed).length;
    const total = allTasks.length;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

    const goalsProgress = goals.map(g => {
        const tTotal = g.phases.flatMap(p => p.tasks).length;
        const tCompleted = g.phases.flatMap(p => p.tasks.filter(t => t.completed)).length;
        return { name: g.name, progress: tTotal > 0 ? Math.round((tCompleted / tTotal) * 100) : 0 };
    });

    return { total, completed, rate, goalsProgress };
  }, [goals]);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <Header title="Insights & Performance" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-secondary p-8 rounded-2xl flex flex-col items-center justify-center text-center border border-white/5 shadow-lg">
            <div className="text-5xl font-black text-accent mb-2">{stats.rate}%</div>
            <div className="text-text-secondary uppercase tracking-widest text-xs font-bold">Overall Efficiency</div>
        </div>
        <div className="bg-secondary p-8 rounded-2xl flex flex-col items-center justify-center text-center border border-white/5 shadow-lg">
            <div className="text-5xl font-black text-green-500 mb-2">{stats.completed}</div>
            <div className="text-text-secondary uppercase tracking-widest text-xs font-bold">Tasks Crushed</div>
        </div>
        <div className="bg-secondary p-8 rounded-2xl flex flex-col items-center justify-center text-center border border-white/5 shadow-lg">
            <div className="text-5xl font-black text-indigo-400 mb-2">{stats.total}</div>
            <div className="text-text-secondary uppercase tracking-widest text-xs font-bold">Milestones Set</div>
        </div>
      </div>

      <div className="bg-secondary p-8 rounded-2xl border border-white/5 shadow-lg">
        <h3 className="text-xl font-bold mb-6 flex items-center">
            <svg className="w-6 h-6 mr-2 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            Goal Breakthroughs
        </h3>
        <div className="space-y-6">
            {stats.goalsProgress.length > 0 ? (
                stats.goalsProgress.map((g, i) => (
                    <div key={i} className="space-y-2">
                        <div className="flex justify-between text-sm font-semibold">
                            <span>{g.name}</span>
                            <span className="text-accent">{g.progress}%</span>
                        </div>
                        <ProgressBar percentage={g.progress} />
                    </div>
                ))
            ) : (
                <div className="text-center text-text-secondary py-12">Set some goals to see your momentum!</div>
            )}
        </div>
      </div>

      <div className="bg-primary/40 p-10 rounded-3xl border-2 border-dashed border-white/10 text-center">
          <div className="max-w-md mx-auto">
              <h4 className="text-lg font-bold text-white mb-2">Aura's Analysis</h4>
              <p className="text-text-secondary text-sm italic">
                  "Your peak productivity window seems to be early morning. Keep focusing on high-impact tasks between 8 AM and 10 AM for maximum flow."
              </p>
          </div>
      </div>
    </div>
  );
};

export default AnalyticsView;
