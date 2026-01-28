import React, { useState, useEffect } from 'react';
import type { Phase } from '../types';

interface PhaseFormProps {
  onSubmit: (data: Omit<Phase, 'id' | 'tasks'>) => void;
  onClose: () => void;
  initialData?: Omit<Phase, 'id' | 'tasks'>;
}

const PhaseForm: React.FC<PhaseFormProps> = ({ onSubmit, onClose, initialData }) => {
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setStartDate(initialData.startDate.split('T')[0]);
      setEndDate(initialData.endDate.split('T')[0]);
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !startDate || !endDate) return;
    onSubmit({ name, startDate, endDate });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="phaseName" className="block text-sm font-medium text-text-secondary mb-1">Phase Name</label>
        <input
          type="text"
          id="phaseName"
          value={name}
          onChange={e => setName(e.target.value)}
          className="block w-full bg-primary border-gray-600 rounded-md shadow-sm py-2 px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
          required
        />
      </div>
       <div>
        <label htmlFor="phaseStartDate" className="block text-sm font-medium text-text-secondary mb-1">Start Date</label>
        <input
          type="date"
          id="phaseStartDate"
          value={startDate}
          onChange={e => setStartDate(e.target.value)}
          className="block w-full bg-primary border-gray-600 rounded-md shadow-sm py-2 px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
          required
        />
      </div>
       <div>
        <label htmlFor="phaseEndDate" className="block text-sm font-medium text-text-secondary mb-1">End Date</label>
        <input
          type="date"
          id="phaseEndDate"
          value={endDate}
          onChange={e => setEndDate(e.target.value)}
          className="block w-full bg-primary border-gray-600 rounded-md shadow-sm py-2 px-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
          required
        />
      </div>
      <div className="flex justify-end space-x-3 pt-4">
        <button type="button" onClick={onClose} className="bg-primary text-text-primary py-2 px-4 rounded-lg hover:bg-opacity-80 transition-colors font-semibold">Cancel</button>
        <button type="submit" className="bg-accent text-white py-2 px-4 rounded-lg hover:bg-accent-hover transition-colors font-bold">{initialData ? 'Save Changes' : 'Create Phase'}</button>
      </div>
    </form>
  );
};

export default PhaseForm;
