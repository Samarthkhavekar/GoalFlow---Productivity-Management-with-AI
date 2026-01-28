import React, { useState, useMemo } from 'react';
import type { Goal, Phase, Task } from '../types';
import ProgressBar from './ProgressBar';
import TaskItem from './TaskItem';
import Modal from './Modal';
import GoalForm from './GoalForm';
import PhaseForm from './PhaseForm';
import TaskForm from './TaskForm';
import { GOAL_RANKS } from '../constants';

type ModalType = 'EDIT_GOAL' | 'ADD_PHASE' | 'EDIT_PHASE' | 'ADD_TASK' | 'EDIT_TASK';

interface GoalCardProps {
  goal: Goal;
  onToggleTask: (goalId: string, phaseId: string, taskId: string) => void;
  onUpdateGoal: (goalId: string, data: Partial<Omit<Goal, 'id' | 'phases'>>) => void;
  onDeleteGoal: (goalId: string) => void;
  onAddPhase: (goalId: string, phase: Omit<Phase, 'id' | 'tasks'>) => void;
  onUpdatePhase: (goalId: string, phaseId: string, data: Partial<Omit<Phase, 'id' | 'tasks'>>) => void;
  onDeletePhase: (goalId: string, phaseId: string) => void;
  onAddTask: (goalId: string, phaseId: string, task: Omit<Task, 'id' | 'completed'>) => void;
  onUpdateTask: (goalId: string, phaseId: string, taskId: string, data: Partial<Omit<Task, 'id' | 'completed'>>) => void;
  onDeleteTask: (goalId: string, phaseId: string, taskId: string) => void;
}

const GoalCard: React.FC<GoalCardProps> = ({ goal, ...props }) => {
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    if (goal.phases.length > 0) initial.add(goal.phases[0].id);
    return initial;
  });
  
  const [modal, setModal] = useState<{type: ModalType | null, data: any}>({ type: null, data: null });

  const closeModal = () => setModal({ type: null, data: null });
  
  const PencilIcon = ({className = "w-5 h-5"}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>;
  const TrashIcon = ({className = "w-5 h-5"}) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
  
  const togglePhase = (phaseId: string) => {
    setExpandedPhases(prev => {
      const newSet = new Set(prev);
      if (newSet.has(phaseId)) newSet.delete(phaseId);
      else newSet.add(phaseId);
      return newSet;
    });
  };

  const goalProgress = useMemo(() => {
    const allTasks = goal.phases.flatMap(p => p.tasks);
    if (allTasks.length === 0) return 0;
    const completedTasks = allTasks.filter(t => t.completed).length;
    return (completedTasks / allTasks.length) * 100;
  }, [goal]);
  
  const currentRank = useMemo(() => GOAL_RANKS.slice().reverse().find(r => goalProgress >= r.min) || GOAL_RANKS[0], [goalProgress]);
  const rankTextColor = useMemo(() => currentRank.color.includes('gradient') ? `text-transparent bg-clip-text ${currentRank.color}` : currentRank.color.replace('bg-', 'text-'), [currentRank.color]);
  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });

  const handleGoalSubmit = (data: Omit<Goal, 'id'|'phases'>) => { props.onUpdateGoal(goal.id, data); closeModal(); }
  const handlePhaseSubmit = (data: Omit<Phase, 'id'|'tasks'>) => {
    if (modal.type === 'ADD_PHASE') props.onAddPhase(goal.id, data);
    else if (modal.type === 'EDIT_PHASE') props.onUpdatePhase(goal.id, modal.data.id, data);
    closeModal();
  }
  const handleTaskSubmit = (data: Omit<Task, 'id'|'completed'>) => {
    if (modal.type === 'ADD_TASK') props.onAddTask(goal.id, modal.data.phaseId, data);
    else if (modal.type === 'EDIT_TASK') props.onUpdateTask(goal.id, modal.data.phaseId, modal.data.id, data);
    closeModal();
  }

  const handleDeleteGoal = () => { if (window.confirm(`Delete goal "${goal.name}"? This cannot be undone.`)) props.onDeleteGoal(goal.id); }
  const handleDeletePhase = (phase: Phase) => { if (window.confirm(`Delete phase "${phase.name}"?`)) props.onDeletePhase(goal.id, phase.id); }
  const handleDeleteTask = (phaseId: string, task: Task) => { if (window.confirm(`Delete task "${task.name}"?`)) props.onDeleteTask(goal.id, phaseId, task.id); }

  const modalTitle = {
    EDIT_GOAL: "Edit Goal",
    ADD_PHASE: "Add New Phase",
    EDIT_PHASE: "Edit Phase",
    ADD_TASK: "Add New Task",
    EDIT_TASK: "Edit Task",
  };

  return (
    <>
    <div className="bg-secondary rounded-xl shadow-lg p-6 w-full">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-grow">
          <h2 className="text-2xl font-bold text-text-primary">{goal.name}</h2>
          <p className="text-sm text-text-secondary">Deadline: {formatDate(goal.deadline)}</p>
        </div>
        <div className="flex items-start space-x-4">
          <div className="flex items-center space-x-2 text-text-secondary">
             <button onClick={() => setModal({ type: 'EDIT_GOAL', data: goal })} className="p-2 rounded-full hover:bg-primary hover:text-accent transition-colors"><PencilIcon /></button>
             <button onClick={handleDeleteGoal} className="p-2 rounded-full hover:bg-primary hover:text-red-500 transition-colors"><TrashIcon /></button>
          </div>
          <div className="text-right">
              <div className={`text-xl font-bold ${rankTextColor}`}>{currentRank.level}</div>
              <p className="text-sm text-text-secondary font-semibold">{Math.round(goalProgress)}%</p>
          </div>
        </div>
      </div>
      <ProgressBar percentage={goalProgress} color={currentRank.color} />

      <div className="mt-6 space-y-4">
        {goal.phases.map(phase => {
          const isExpanded = expandedPhases.has(phase.id);
          const phaseProgress = useMemo(() => phase.tasks.length === 0 ? 0 : (phase.tasks.filter(t => t.completed).length / phase.tasks.length) * 100, [phase.tasks]);
          
          return (
            <div key={phase.id} className="border border-primary rounded-lg overflow-hidden">
              <div className="w-full flex justify-between items-center p-4 bg-primary group">
                 <button onClick={() => togglePhase(phase.id)} className="flex-grow flex items-center space-x-3 text-left">
                     <svg className={`w-6 h-6 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    <div className="flex flex-col items-start">
                        <span className="font-semibold text-lg">{phase.name}</span>
                        <span className="text-xs text-text-secondary">{formatDate(phase.startDate)} - {formatDate(phase.endDate)}</span>
                    </div>
                </button>
                <div className="flex items-center space-x-4">
                  <div className="w-24"><ProgressBar percentage={phaseProgress} /></div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                    <button onClick={() => setModal({ type: 'EDIT_PHASE', data: phase })} className="p-2 rounded-full hover:bg-secondary hover:text-accent"><PencilIcon className="w-4 h-4" /></button>
                    <button onClick={() => handleDeletePhase(phase)} className="p-2 rounded-full hover:bg-secondary hover:text-red-500"><TrashIcon className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
              {isExpanded && (
                <div className="p-4 space-y-2">
                  {phase.tasks.map(task => ( <TaskItem key={task.id} task={task} onToggle={() => props.onToggleTask(goal.id, phase.id, task.id)} onEdit={() => setModal({type: 'EDIT_TASK', data: {...task, phaseId: phase.id}})} onDelete={() => handleDeleteTask(phase.id, task)} /> ))}
                  <button onClick={() => setModal({ type: 'ADD_TASK', data: { phaseId: phase.id } })} className="w-full text-center py-2 mt-2 bg-primary hover:bg-accent hover:text-white rounded-lg transition-colors text-accent font-semibold">+ Add Task</button>
                </div>
              )}
            </div>
          );
        })}
        <button onClick={() => setModal({ type: 'ADD_PHASE', data: null })} className="w-full text-center py-2 bg-primary hover:bg-accent hover:text-white rounded-lg transition-colors text-accent font-semibold">+ Add Phase</button>
      </div>
    </div>
    <Modal isOpen={!!modal.type} onClose={closeModal} title={modal.type ? modalTitle[modal.type] : ''}>
        {modal.type === 'EDIT_GOAL' && <GoalForm onSubmit={handleGoalSubmit} onClose={closeModal} initialData={modal.data} />}
        {(modal.type === 'ADD_PHASE' || modal.type === 'EDIT_PHASE') && <PhaseForm onSubmit={handlePhaseSubmit} onClose={closeModal} initialData={modal.type === 'EDIT_PHASE' ? modal.data : undefined} />}
        {(modal.type === 'ADD_TASK' || modal.type === 'EDIT_TASK') && <TaskForm onSubmit={handleTaskSubmit} onClose={closeModal} initialData={modal.type === 'EDIT_TASK' ? modal.data : undefined} />}
    </Modal>
    </>
  );
};

export default GoalCard;
