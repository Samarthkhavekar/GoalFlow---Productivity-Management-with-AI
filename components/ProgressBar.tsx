import React from 'react';

interface ProgressBarProps {
  percentage: number;
  color?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ percentage, color = 'bg-accent' }) => {
  const safePercentage = Math.max(0, Math.min(100, percentage));

  return (
    <div className="w-full bg-primary rounded-full h-2.5">
      <div
        className={`${color} h-2.5 rounded-full transition-all duration-500 ease-out`}
        style={{ width: `${safePercentage}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
