
import React, { useState, useMemo } from 'react';
import type { ViewType, Goal } from './types';
import { useGoals } from './hooks/useGoals';
import Layout from './components/Layout';
import GoalsView from './components/GoalsView';
import TodayView from './components/TodayView';
import ProfileView from './components/ProfileView';
import GeminiView from './components/GeminiView';
import CalendarView from './components/CalendarView';
import WeeklyView from './components/WeeklyView';
import AnalyticsView from './components/AnalyticsView';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('Goals');
  const { 
    goals, addGoal, importGoal, addPhase, addTask, toggleTaskCompletion, 
    updateGoal, deleteGoal, updatePhase, deletePhase, updateTask, deleteTask 
  } = useGoals();
  
  const allTasks = useMemo(() => goals.flatMap(g => g.phases.flatMap(p => p.tasks)), [goals]);
  const completedTasks = useMemo(() => allTasks.filter(t => t.completed), [allTasks]);

  const auraScore = useMemo(() => {
    // +10 for each completed task, -5 for each incomplete task
    return completedTasks.length * 10 - (allTasks.length - completedTasks.length) * 5;
  }, [allTasks.length, completedTasks.length]);
  
  const renderContent = () => {
    switch (activeView) {
      case 'Goals':
        return <GoalsView 
          goals={goals} 
          onToggleTask={toggleTaskCompletion}
          onAddGoal={addGoal}
          onUpdateGoal={updateGoal}
          onDeleteGoal={deleteGoal}
          onAddPhase={addPhase}
          onUpdatePhase={updatePhase}
          onDeletePhase={deletePhase}
          onAddTask={addTask}
          onUpdateTask={updateTask}
          onDeleteTask={deleteTask}
        />;
      case 'Today':
        return <TodayView goals={goals} />;
      case 'Profile':
        return (
          <ProfileView 
            auraScore={auraScore} 
            totalGoals={goals.length}
            totalTasks={allTasks.length}
            completedTasks={completedTasks.length}
          />
        );
      case 'Gemini':
        return <GeminiView goals={goals} onImportGoal={importGoal} />;
      case 'Calendar':
        return <CalendarView goals={goals} />;
      case 'Weekly':
        return <WeeklyView goals={goals} />;
      case 'Analytics':
        return <AnalyticsView goals={goals} />;
      default:
        return <GoalsView 
          goals={goals} 
          onToggleTask={toggleTaskCompletion}
          onAddGoal={addGoal}
          onUpdateGoal={updateGoal}
          onDeleteGoal={deleteGoal}
          onAddPhase={addPhase}
          onUpdatePhase={updatePhase}
          onDeletePhase={deletePhase}
          onAddTask={addTask}
          onUpdateTask={updateTask}
          onDeleteTask={deleteTask}
        />;
    }
  };

  return (
    <Layout activeView={activeView} setActiveView={setActiveView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
