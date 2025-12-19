
import React from 'react';

interface HeaderProps {
  progress: number;
}

const Header: React.FC<HeaderProps> = ({ progress }) => {
  return (
    <div className="sticky top-0 z-20 pt-4 pb-4">
      <div className="flex items-center justify-between px-6 py-4 glass-light rounded-3xl shadow-xl shadow-gray-200/50 border-white">
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center justify-center w-8 h-8 rounded-lg bg-gray-50 border border-gray-100">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
              CREATIVE ENGINE
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100 uppercase tracking-widest font-black">Pro</span>
            </h1>
            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-[0.2em]">Automated Content Orchestration</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex flex-col items-end">
            <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest mb-0.5">Model Status</span>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Nanobanana 3 Ready
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl overflow-hidden border border-gray-100 ring-4 ring-gray-50 p-0.5 shadow-sm">
            <img src="https://picsum.photos/100/100?random=1" alt="Profile" className="w-full h-full object-cover rounded-[14px]" />
          </div>
        </div>
      </div>
      
      {progress > 0 && (
        <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full instagram-gradient transition-all duration-700 ease-in-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
    </div>
  );
};

export default Header;
