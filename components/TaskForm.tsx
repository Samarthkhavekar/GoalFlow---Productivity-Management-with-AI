import React, { useState, useEffect } from 'react';
import type { Task } from '../types';

interface TaskFormProps {
  onSubmit: (data: Omit<Task, 'id' | 'completed'>) => void;
  onClose: () => void;
  initialData?: Omit<Task, 'id' | 'completed'>;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, onClose, initialData }) => {
  const [name, setName] = useState('');

  const toDateTimeLocal = (isoString: string) => isoString ? new Date(new Date(isoString).getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16) : '';
  const fromDateTimeLocal = (localString: string) => localString ? new Date(localString).toISOString() : '';

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setStartDate(toDateTimeLocal(initialData.startDate));
      setEndDate(toDateTimeLocal(initialData.endDate));
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !startDate || !endDate) return;
    onSubmit({ name, startDate: fromDateTimeLocal(startDate), endDate: fromDateTimeLocal(endDate) });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="taskName" className="block text-sm font-medium text-text-secondary mb-1">Task Name</label>
        <input
          type="text"
          id="taskName"
          value={name}
          onChange={e => setName(e.target.value)}
          className="block w-full bg-primary border-gray-600 rounded-md shadow-sm py-2 px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
          required
        />
      </div>
      <div>
        <label htmlFor="taskStartDate" className="block text-sm font-medium text-text-secondary mb-1">Start Time</label>
        <input
          type="datetime-local"
          id="taskStartDate"
          value={startDate}
          onChange={e => setStartDate(e.target.value)}
          className="block w-full bg-primary border-gray-600 rounded-md shadow-sm py-2 px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
          required
        />
      </div>
      <div>
        <label htmlFor="taskEndDate" className="block text-sm font-medium text-text-secondary mb-1">End Time</label>
        <input
          type="datetime-local"
          id="taskEndDate"
          value={endDate}
          onChange={e => setEndDate(e.target.value)}
          className="block w-full bg-primary border-gray-600 rounded-md shadow-sm py-2 px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
          required
        />
      </div>
      <div className="flex justify-end space-x-3 pt-4">
        <button type="button" onClick={onClose} className="bg-primary text-text-primary py-2 px-4 rounded-lg hover:bg-opacity-80 transition-colors font-semibold">Cancel</button>
        <button type="submit" className="bg-accent text-white py-2 px-4 rounded-lg hover:bg-accent-hover transition-colors font-bold">{initialData ? 'Save Changes' : 'Create Task'}</button>
      </div>
    </form>
  );
};

export default TaskForm;
