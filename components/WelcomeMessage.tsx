
import React from 'react';

export const WelcomeMessage: React.FC = () => {
  return (
    <div className="text-center p-8 bg-slate-800/30 border border-dashed border-slate-700 rounded-lg">
      <i className="fa-solid fa-wand-magic-sparkles text-5xl text-cyan-500 mb-4"></i>
      <h2 className="text-2xl font-bold mb-2">Find Your Next Big Idea</h2>
      <p className="text-slate-400 max-w-xl mx-auto">
        Enter a topic above to discover what questions people are asking. This tool helps you find gaps in existing content,
        giving you the perfect starting point for your next article, video, or product.
      </p>
    </div>
  );
};
