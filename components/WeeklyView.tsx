
import React, { useMemo } from 'react';
import type { Goal } from '../types';
import Header from './Header';

interface WeeklyViewProps {
  goals: Goal[];
}

const WeeklyView: React.FC<WeeklyViewProps> = ({ goals }) => {
  const currentWeekDays = useMemo(() => {
    const today = new Date();
    const day = today.getDay();
    const diff = today.getDate() - day;
    const sunday = new Date(today.setDate(diff));
    
    return Array.from({ length: 7 }, (_, i) => {
        const d = new Date(sunday);
        d.setDate(sunday.getDate() + i);
        return d;
    });
  }, []);

  const tasksByDay = useMemo(() => {
    return currentWeekDays.map(day => {
        const dateStr = day.toISOString().split('T')[0];
        return goals.flatMap(g => g.phases.flatMap(p => p.tasks.filter(t => t.startDate.startsWith(dateStr))))
                    .sort((a, b) => a.startDate.localeCompare(b.startDate));
    });
  }, [goals, currentWeekDays]);

  const formatTime = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

  return (
    <div>
      <Header title="Weekly Flow" />
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {currentWeekDays.map((day, idx) => {
            const isToday = new Date().toDateString() === day.toDateString();
            const dayTasks = tasksByDay[idx];

            return (
                <div key={idx} className={`flex flex-col rounded-2xl p-4 transition-all ${isToday ? 'bg-accent/10 border-2 border-accent shadow-xl ring-4 ring-accent/5' : 'bg-secondary border border-white/5'}`}>
                    <div className="text-center mb-4 border-b border-white/5 pb-2">
                        <span className={`block text-xs uppercase font-black tracking-widest ${isToday ? 'text-accent' : 'text-text-secondary'}`}>
                            {day.toLocaleDateString('default', { weekday: 'short' })}
                        </span>
                        <span className={`text-2xl font-bold ${isToday ? 'text-white' : 'text-text-secondary'}`}>
                            {day.getDate()}
                        </span>
                    </div>
                    
                    <div className="space-y-3 flex-1">
                        {dayTasks.length > 0 ? (
                            dayTasks.map(task => (
                                <div key={task.id} className={`p-3 rounded-xl border text-xs ${task.completed ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-primary border-white/5 text-white'}`}>
                                    <div className="font-bold truncate mb-1">{task.name}</div>
                                    <div className="text-[10px] opacity-60 font-mono">{formatTime(task.startDate)}</div>
                                </div>
                            ))
                        ) : (
                            <div className="text-[10px] text-center text-text-secondary py-4 italic">No tasks</div>
                        )}
                    </div>
                </div>
            );
        })}
      </div>
    </div>
  );
};

export default WeeklyView;
