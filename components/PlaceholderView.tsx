import React from 'react';
import Header from './Header';
import type { ViewType } from '../types';

interface PlaceholderViewProps {
  viewName: ViewType;
}

const PlaceholderView: React.FC<PlaceholderViewProps> = ({ viewName }) => {
  return (
    <div>
      <Header title={viewName} />
      <div className="flex flex-col items-center justify-center h-96 bg-secondary rounded-xl shadow-lg border-2 border-dashed border-primary">
        <svg className="w-16 h-16 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
        <h2 className="mt-6 text-2xl font-bold text-text-primary">Coming Soon!</h2>
        <p className="mt-2 text-text-secondary">The <span className="font-semibold text-accent">{viewName}</span> feature is currently under development.</p>
        <p className="text-text-secondary">Stay tuned for updates!</p>
      </div>
    </div>
  );
};

export default PlaceholderView;
