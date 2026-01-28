import React, { useState } from 'react';
import type { Goal, Phase, Task } from '../types';
import Header from './Header';
import GoalCard from './GoalCard';
import Modal from './Modal';
import GoalForm from './GoalForm';

interface GoalsViewProps {
  goals: Goal[];
  onToggleTask: (goalId: string, phaseId: string, taskId: string) => void;
  onAddGoal: (goal: Omit<Goal, 'id' | 'phases'>) => void;
  onUpdateGoal: (goalId: string, data: Partial<Omit<Goal, 'id' | 'phases'>>) => void;
  onDeleteGoal: (goalId: string) => void;
  onAddPhase: (goalId: string, phase: Omit<Phase, 'id' | 'tasks'>) => void;
  onUpdatePhase: (goalId: string, phaseId: string, data: Partial<Omit<Phase, 'id' | 'tasks'>>) => void;
  onDeletePhase: (goalId: string, phaseId: string) => void;
  onAddTask: (goalId: string, phaseId: string, task: Omit<Task, 'id' | 'completed'>) => void;
  onUpdateTask: (goalId: string, phaseId: string, taskId: string, data: Partial<Omit<Task, 'id' | 'completed'>>) => void;
  onDeleteTask: (goalId: string, phaseId: string, taskId: string) => void;
}

const GoalsView: React.FC<GoalsViewProps> = (props) => {
  const [isAddGoalModalOpen, setIsAddGoalModalOpen] = useState(false);

  const handleAddGoal = (data: Omit<Goal, 'id' | 'phases'>) => {
    props.onAddGoal(data);
    setIsAddGoalModalOpen(false);
  };

  return (
    <div>
      <Header
        title="Goals"
        actionButton={
          <button 
            onClick={() => setIsAddGoalModalOpen(true)}
            className="bg-accent hover:bg-accent-hover text-white font-bold py-2 px-4 rounded-lg transition-colors shadow-md flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
            <span>Create New Goal</span>
          </button>
        }
      />
      <div className="space-y-8">
        {props.goals.map(goal => (
          <GoalCard key={goal.id} goal={goal} {...props} />
        ))}
      </div>
      <Modal 
        isOpen={isAddGoalModalOpen} 
        onClose={() => setIsAddGoalModalOpen(false)}
        title="Create a New Goal"
      >
        <GoalForm onSubmit={handleAddGoal} onClose={() => setIsAddGoalModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default GoalsView;
