import React, { useState, useEffect } from 'react';
import type { Goal } from '../types';

interface GoalFormProps {
  onSubmit: (data: Omit<Goal, 'id' | 'phases'>) => void;
  onClose: () => void;
  initialData?: Omit<Goal, 'id' | 'phases'>;
}

const GoalForm: React.FC<GoalFormProps> = ({ onSubmit, onClose, initialData }) => {
  const [name, setName] = useState('');
  const [deadline, setDeadline] = useState('');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setDeadline(initialData.deadline.split('T')[0]); // Ensure correct date format for input
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !deadline) return;
    onSubmit({ name, deadline });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="goalName" className="block text-sm font-medium text-text-secondary mb-1">Goal Name</label>
        <input
          type="text"
          id="goalName"
          value={name}
          onChange={e => setName(e.target.value)}
          className="block w-full bg-primary border-gray-600 rounded-md shadow-sm py-2 px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
          required
        />
      </div>
      <div>
        <label htmlFor="goalDeadline" className="block text-sm font-medium text-text-secondary mb-1">Deadline</label>
        <input
          type="date"
          id="goalDeadline"
          value={deadline}
          onChange={e => setDeadline(e.target.value)}
          className="block w-full bg-primary border-gray-600 rounded-md shadow-sm py-2 px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
          required
        />
      </div>
      <div className="flex justify-end space-x-3 pt-4">
        <button type="button" onClick={onClose} className="bg-primary text-text-primary py-2 px-4 rounded-lg hover:bg-opacity-80 transition-colors font-semibold">Cancel</button>
        <button type="submit" className="bg-accent text-white py-2 px-4 rounded-lg hover:bg-accent-hover transition-colors font-bold">{initialData ? 'Save Changes' : 'Create Goal'}</button>
      </div>
    </form>
  );
};

export default GoalForm;
