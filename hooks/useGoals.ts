
import { useState, useCallback, useEffect } from 'react';
import type { Goal, Phase, Task } from '../types';

const STORAGE_KEY = 'goalflow_data_v1';

const getISODate = (offsetDays: number = 0) => {
    const date = new Date();
    date.setDate(date.getDate() + offsetDays);
    return date.toISOString().split('T')[0];
}

const getISODateTime = (offsetDays: number, hour: number, minute: number) => {
    const date = new Date();
    date.setDate(date.getDate() + offsetDays);
    date.setHours(hour, minute, 0, 0);
    return date.toISOString();
}

const initialGoals: Goal[] = [
  {
    id: 'goal-1',
    name: 'Learn Web Development',
    deadline: getISODate(90),
    phases: [
      {
        id: 'phase-1-1',
        name: 'Frontend Fundamentals',
        startDate: getISODate(0),
        endDate: getISODate(30),
        tasks: [
          { id: 'task-1-1-1', name: 'HTML/CSS Basics', completed: true, startDate: getISODateTime(0, 9, 0), endDate: getISODateTime(0, 11, 0) },
          { id: 'task-1-1-2', name: 'JavaScript Fundamentals', completed: false, startDate: getISODateTime(1, 13, 0), endDate: getISODateTime(1, 15, 0) },
          { id: 'task-1-1-3', name: 'Study React Hooks', completed: false, startDate: getISODateTime(0, 13, 0), endDate: getISODateTime(0, 15, 0) },
        ],
      },
    ],
  }
];

export const useGoals = () => {
  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialGoals;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  }, [goals]);

  const addGoal = useCallback((goal: Omit<Goal, 'id' | 'phases'>) => {
    setGoals(prev => [...prev, { ...goal, id: `goal-${Date.now()}`, phases: [] }]);
  }, []);

  const importGoal = useCallback((goal: Goal) => {
    setGoals(prev => [...prev, goal]);
  }, []);

  const addPhase = useCallback((goalId: string, phase: Omit<Phase, 'id' | 'tasks'>) => {
    setGoals(prev => prev.map(g => 
      g.id === goalId 
        ? { ...g, phases: [...g.phases, { ...phase, id: `phase-${Date.now()}`, tasks: [] }] }
        : g
    ));
  }, []);

  const addTask = useCallback((goalId: string, phaseId: string, task: Omit<Task, 'id' | 'completed'>) => {
    setGoals(prev => prev.map(g => {
      if (g.id !== goalId) return g;
      return {
        ...g,
        phases: g.phases.map(p => {
          if (p.id !== phaseId) return p;
          return { ...p, tasks: [...p.tasks, { ...task, id: `task-${Date.now()}`, completed: false }] };
        })
      };
    }));
  }, []);

  const toggleTaskCompletion = useCallback((goalId: string, phaseId: string, taskId: string) => {
    setGoals(prevGoals => 
      prevGoals.map(goal => {
        if (goal.id === goalId) {
          return {
            ...goal,
            phases: goal.phases.map(phase => {
              if (phase.id === phaseId) {
                return {
                  ...phase,
                  tasks: phase.tasks.map(task => 
                    task.id === taskId ? { ...task, completed: !task.completed } : task
                  ),
                };
              }
              return phase;
            }),
          };
        }
        return goal;
      })
    );
  }, []);

  const updateGoal = useCallback((goalId: string, updatedData: Partial<Omit<Goal, 'id' | 'phases'>>) => {
    setGoals(prev => prev.map(g => g.id === goalId ? { ...g, ...updatedData } : g));
  }, []);

  const updatePhase = useCallback((goalId: string, phaseId: string, updatedData: Partial<Omit<Phase, 'id' | 'tasks'>>) => {
    setGoals(prev => prev.map(g => {
      if (g.id !== goalId) return g;
      return {
        ...g,
        phases: g.phases.map(p => p.id === phaseId ? { ...p, ...updatedData } : p)
      };
    }));
  }, []);

  const updateTask = useCallback((goalId: string, phaseId: string, taskId: string, updatedData: Partial<Omit<Task, 'id' | 'completed'>>) => {
    setGoals(prev => prev.map(g => {
        if (g.id !== goalId) return g;
        return {
            ...g,
            phases: g.phases.map(p => {
                if (p.id !== phaseId) return p;
                return {
                    ...p,
                    tasks: p.tasks.map(t => t.id === taskId ? { ...t, ...updatedData } : t)
                };
            })
        };
    }));
  }, []);

  const deleteGoal = useCallback((goalId: string) => {
    setGoals(prev => prev.filter(g => g.id !== goalId));
  }, []);

  const deletePhase = useCallback((goalId: string, phaseId: string) => {
      setGoals(prev => prev.map(g => {
          if (g.id !== goalId) return g;
          return { ...g, phases: g.phases.filter(p => p.id !== phaseId) };
      }));
  }, []);

  const deleteTask = useCallback((goalId: string, phaseId: string, taskId: string) => {
      setGoals(prev => prev.map(g => {
          if (g.id !== goalId) return g;
          return {
              ...g,
              phases: g.phases.map(p => {
                  if (p.id !== phaseId) return p;
                  return { ...p, tasks: p.tasks.filter(t => t.id !== taskId) };
              })
          };
      }));
  }, []);

  return { 
    goals, 
    addGoal, importGoal, addPhase, addTask, 
    toggleTaskCompletion, updateGoal, updatePhase, updateTask,
    deleteGoal, deletePhase, deleteTask
  };
};
