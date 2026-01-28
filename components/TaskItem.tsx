import React from 'react';
import type { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onEdit, onDelete }) => {
  const formatTime = (isoString: string) => new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  const PencilIcon = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>;
  const TrashIcon = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;


  return (
    <div className="flex items-center justify-between p-3 bg-primary rounded-lg hover:bg-secondary/50 transition-colors duration-200 group">
      <div className="flex items-center space-x-4">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          className="h-5 w-5 rounded bg-secondary border-gray-500 text-accent focus:ring-accent focus:ring-2 cursor-pointer"
        />
        <span className={`font-medium ${task.completed ? 'line-through text-text-secondary' : 'text-text-primary'}`}>
          {task.name}
        </span>
      </div>
      <div className="flex items-center space-x-2">
        <div className="text-sm text-text-secondary">
          {formatTime(task.startDate)} - {formatTime(task.endDate)}
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1">
            <button onClick={onEdit} className="p-1.5 rounded-md hover:bg-accent hover:text-white text-text-secondary transition-colors"><PencilIcon /></button>
            <button onClick={onDelete} className="p-1.5 rounded-md hover:bg-red-500 hover:text-white text-text-secondary transition-colors"><TrashIcon /></button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
