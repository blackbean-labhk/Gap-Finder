
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center gap-4">
        <i className="fa-solid fa-lightbulb text-3xl text-cyan-400"></i>
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">Keyword Gap Finder</h1>
          <p className="text-sm text-slate-400">Uncover questions that need answers</p>
        </div>
      </div>
    </header>
  );
};
