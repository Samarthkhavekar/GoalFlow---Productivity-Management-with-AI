
import React, { useState, useMemo } from 'react';
import type { Goal } from '../types';
import Header from './Header';

interface CalendarViewProps {
  goals: Goal[];
}

const CalendarView: React.FC<CalendarViewProps> = ({ goals }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const monthData = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const totalDays = daysInMonth(year, month);
    const startDay = firstDayOfMonth(year, month);
    
    const days = [];
    for (let i = 0; i < startDay; i++) days.push(null);
    for (let i = 1; i <= totalDays; i++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
        const dayTasks = goals.flatMap(g => g.phases.flatMap(p => p.tasks.filter(t => t.startDate.startsWith(dateStr))));
        days.push({ day: i, dateStr, tasks: dayTasks });
    }
    return days;
  }, [currentDate, goals]);

  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="max-w-6xl mx-auto">
      <Header 
        title="Schedule" 
        actionButton={
          <div className="flex space-x-2">
            <button onClick={prevMonth} className="p-2 bg-secondary rounded-lg hover:bg-accent transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button onClick={nextMonth} className="p-2 bg-secondary rounded-lg hover:bg-accent transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        }
      />
      
      <div className="bg-secondary rounded-2xl overflow-hidden shadow-2xl border border-white/5">
        <div className="grid grid-cols-7 bg-primary/50 text-center py-4 text-text-secondary font-bold text-sm tracking-widest uppercase">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
        </div>
        <div className="grid grid-cols-7 border-t border-white/5">
          {monthData.map((day, idx) => (
            <div key={idx} className={`min-h-[120px] p-2 border-r border-b border-white/5 flex flex-col ${!day ? 'bg-primary/20' : 'bg-transparent'}`}>
              {day && (
                <>
                  <span className={`text-sm font-bold mb-2 ${new Date().toDateString() === new Date(day.dateStr).toDateString() ? 'text-accent' : 'text-text-secondary'}`}>
                    {day.day}
                  </span>
                  <div className="space-y-1 overflow-y-auto max-h-[80px] custom-scrollbar">
                    {day.tasks.map(t => (
                      <div key={t.id} className={`text-[10px] px-1.5 py-0.5 rounded truncate border ${t.completed ? 'bg-green-500/20 border-green-500/30 text-green-300' : 'bg-accent/20 border-accent/30 text-accent-hover'}`}>
                        {t.name}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex justify-center items-center text-2xl font-black text-white/20 uppercase tracking-tighter pointer-events-none">
        {monthName}
      </div>
    </div>
  );
};

export default CalendarView;
