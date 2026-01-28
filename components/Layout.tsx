import React from 'react';
import type { ViewType } from '../types';
import { NAV_ITEMS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView }) => {
  return (
    <div className="flex h-screen bg-primary">
      {/* Sidebar */}
      <aside className="w-64 bg-secondary flex flex-col p-4 fixed h-full">
        <div className="flex items-center mb-10">
          <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
          <h1 className="text-2xl font-bold ml-2 text-text-primary">GoalFlow</h1>
        </div>
        <nav className="flex flex-col space-y-2">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveView(item.name as ViewType)}
              className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
                activeView === item.name
                  ? 'bg-accent text-white shadow-lg'
                  : 'text-text-secondary hover:bg-primary hover:text-text-primary'
              }`}
            >
              {item.icon}
              <span className="font-semibold">{item.name}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

export default Layout;
