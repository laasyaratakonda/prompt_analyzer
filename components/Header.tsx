
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 py-4 px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-tr from-indigo-600 to-violet-500 w-10 h-10 rounded-xl flex items-center justify-center shadow-indigo-200 shadow-lg">
          <i className="fa-solid fa-microscope text-white text-xl"></i>
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-800">PromptClarity</h1>
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Meta-Project Analyzer</p>
        </div>
      </div>
      
      <div className="hidden sm:flex items-center gap-6">
        <nav className="flex items-center gap-4 text-sm font-medium text-slate-500">
          <a href="#" className="hover:text-indigo-600 transition-colors">Documentation</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Guide</a>
        </nav>
        <button className="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
          Settings
        </button>
      </div>
    </header>
  );
};

export default Header;
