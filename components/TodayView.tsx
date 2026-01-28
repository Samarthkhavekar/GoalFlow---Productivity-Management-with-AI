import React, { useMemo } from 'react';
import type { Goal, Task } from '../types';
import Header from './Header';

interface TodayViewProps {
  goals: Goal[];
}

interface ScheduledTask extends Task {
  goalName: string;
}

const TodayView: React.FC<TodayViewProps> = ({ goals }) => {
  const today = new Date();
  const todayString = today.toISOString().split('T')[0];
  
  const todayTasks = useMemo((): ScheduledTask[] => {
    const tasks: ScheduledTask[] = [];
    goals.forEach(goal => {
      goal.phases.forEach(phase => {
        phase.tasks.forEach(task => {
          if (new Date(task.startDate).toISOString().split('T')[0] === todayString) {
            tasks.push({ ...task, goalName: goal.name });
          }
        });
      });
    });
    return tasks.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  }, [goals, todayString]);

  const formatTime = (isoString: string) => new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  
  const todayDateFormatted = today.toLocaleDateString(undefined, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
  });

  return (
    <div>
      <Header title="Today's Plan" />
      <div className="bg-secondary p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-text-primary mb-1">{todayDateFormatted}</h2>
        <div className="border-b border-primary mb-6"></div>
        {todayTasks.length > 0 ? (
          <div className="space-y-4">
            {todayTasks.map(task => (
              <div key={task.id} className="flex items-center space-x-4 p-4 bg-primary rounded-lg">
                <div className="flex flex-col items-center justify-center bg-accent text-white rounded-lg p-2 w-24">
                  <span className="font-bold text-lg">{formatTime(task.startDate)}</span>
                  <span className="text-xs">to</span>
                  <span className="font-bold text-lg">{formatTime(task.endDate)}</span>
                </div>
                <div className="flex-grow">
                  <h3 className={`text-xl font-semibold ${task.completed ? 'line-through text-text-secondary' : 'text-text-primary'}`}>{task.name}</h3>
                  <p className="text-sm text-text-secondary">
                    ↳ Part of: <span className="font-medium text-accent/80">{task.goalName}</span> goal
                  </p>
                </div>
                <div className={`w-4 h-4 rounded-full ${task.completed ? 'bg-green-500' : 'bg-gray-500'}`} title={task.completed ? 'Completed' : 'Pending'}></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <svg className="mx-auto h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="mt-2 text-lg font-medium text-text-primary">All Clear!</h3>
            <p className="mt-1 text-sm text-text-secondary">You have no tasks scheduled for today. Enjoy your day!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodayView;
