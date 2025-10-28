
import React from 'react';

interface SearchBarProps {
  topic: string;
  setTopic: (topic: string) => void;
  onSearch: (topic: string) => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ topic, setTopic, onSearch, isLoading }) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(topic);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mt-4">
      <div className="relative">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter a topic, e.g., 'sustainable gardening' or 'React state management'"
          disabled={isLoading}
          className="w-full p-4 pr-32 bg-slate-800 border-2 border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none transition-all duration-300 placeholder-slate-500 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isLoading || !topic.trim()}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <i className="fa-solid fa-spinner fa-spin"></i>
              <span>Searching...</span>
            </>
          ) : (
            <>
              <i className="fa-solid fa-magnifying-glass"></i>
              <span>Find Gaps</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
