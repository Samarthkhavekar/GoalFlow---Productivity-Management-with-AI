import React from 'react';
import Header from './Header';
import { AURA_TAGS, GOAL_RANKS } from '../constants';
import type { GoalRank } from '../types';

interface ProfileViewProps {
  auraScore: number;
  totalGoals: number;
  totalTasks: number;
  completedTasks: number;
}

const ProfileView: React.FC<ProfileViewProps> = ({
  auraScore,
  totalGoals,
  totalTasks,
  completedTasks,
}) => {
  const currentAuraTag = AURA_TAGS.slice().reverse().find(t => auraScore >= t.min) || AURA_TAGS[0];

  const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-primary p-6 rounded-lg flex items-center space-x-4">
      <div className="bg-secondary p-3 rounded-full">{icon}</div>
      <div>
        <p className="text-sm text-text-secondary">{title}</p>
        <p className="text-2xl font-bold text-text-primary">{value}</p>
      </div>
    </div>
  );

  return (
    <div>
      <Header title="Profile & Progress" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Profile Card */}
        <div className="lg:col-span-3 bg-secondary p-8 rounded-xl shadow-lg flex flex-col items-center text-center">
            <div className="relative mb-4">
                <img
                    className="h-24 w-24 rounded-full ring-4 ring-accent"
                    src="https://picsum.photos/seed/goalflow/200"
                    alt="User Avatar"
                />
            </div>
            <h2 className="text-3xl font-bold text-text-primary">Alex Rider</h2>
            <p className="text-text-secondary mb-4">Productivity Enthusiast</p>
            
            <div className="bg-primary rounded-lg p-4 w-full max-w-sm">
                <p className="text-sm text-text-secondary">Current Aura Tag</p>
                <p className={`text-2xl font-bold ${currentAuraTag.color}`}>{currentAuraTag.tag}</p>
                <p className="text-xs text-text-secondary mt-1">Aura Score: {auraScore}</p>
            </div>
        </div>
        
        {/* Stats Grid */}
        <StatCard title="Active Goals" value={totalGoals} icon={<svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>} />
        <StatCard title="Tasks Completed" value={completedTasks} icon={<svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
        <StatCard title="Total Tasks" value={totalTasks} icon={<svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>} />
      </div>

       <div className="mt-8 bg-secondary p-6 rounded-xl">
            <h3 className="text-xl font-bold mb-4">Goal Ranks</h3>
            <div className="space-y-3">
            {GOAL_RANKS.map(rank => (
                <div key={rank.level} className="flex items-center">
                    <div className="w-32 font-semibold">{rank.level}</div>
                    <div className="flex-1">
                        <div className="w-full bg-primary rounded-full h-2.5">
                            <div className={`${rank.color} h-2.5 rounded-full`}></div>
                        </div>
                    </div>
                    <div className="w-24 text-right text-sm text-text-secondary">{rank.min}%{rank.max > rank.min ? ` - ${rank.max}%` : ''}</div>
                </div>
            ))}
            </div>
        </div>
    </div>
  );
};

export default ProfileView;