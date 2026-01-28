import React from 'react';

interface HeaderProps {
  title: string;
  actionButton?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ title, actionButton }) => {
  return (
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-4xl font-bold text-text-primary tracking-tight">{title}</h1>
      {actionButton}
    </div>
  );
};

export default Header;
