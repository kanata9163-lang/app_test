
import React, { useRef } from 'react';
import { GeneratorState } from '../types';

interface SidebarProps {
  state: GeneratorState;
  setState: React.Dispatch<React.SetStateAction<GeneratorState>>;
  onGenerate: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ state, setState, onGenerate }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    (Array.from(files) as File[]).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setState(prev => ({
          ...prev,
          referenceImages: [...prev.referenceImages, reader.result as string].slice(-5)
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setState(prev => ({
      ...prev,
      referenceImages: prev.referenceImages.filter((_, i) => i !== index)
    }));
  };

  return (
    <aside className="w-full lg:w-96 bg-white border-r border-gray-100 flex flex-col h-screen p-8 overflow-y-auto">
      <div className="flex items-center gap-4 mb-12">
        <div className="w-12 h-12 instagram-gradient rounded-[18px] flex items-center justify-center shadow-lg shadow-orange-500/20">
           <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <div>
          <span className="text-xl font-black text-gray-900 tracking-tighter block leading-none">INSTAGEN</span>
          <span className="text-[10px] font-bold text-gray-400 tracking-[0.3em] uppercase">Architecture</span>
        </div>
      </div>

      <div className="space-y-10 flex-1">
        <section>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1 h-4 bg-orange-500 rounded-full"></span>
            <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Post Strategy</label>
          </div>
          <textarea
            value={state.theme}
            onChange={(e) => setState(prev => ({ ...prev, theme: e.target.value }))}
            placeholder="テーマやメッセージを入力してください..."
            className="w-full h-36 p-5 bg-gray-50 border border-gray-100 rounded-[24px] focus:ring-2 focus:ring-orange-500/20 focus:bg-white focus:border-orange-500/40 outline-none transition-all resize-none text-sm text-gray-800 placeholder-gray-300 font-medium"
          />
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="w-1 h-4 bg-pink-500 rounded-full"></span>
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Style Deck</label>
            </div>
            <span className="text-[10px] font-bold text-gray-300">{state.referenceImages.length}/5</span>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {state.referenceImages.map((img, idx) => (
              <div key={idx} className="relative aspect-square rounded-[16px] overflow-hidden border border-gray-100 group shadow-sm transition-all hover:scale-105 hover:shadow-md">
                <img src={img} className="w-full h-full object-cover" alt="Reference" />
                <button 
                  onClick={() => removeImage(idx)}
                  className="absolute inset-0 bg-white/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
            {state.referenceImages.length < 5 && (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="aspect-square rounded-[16px] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-300 hover:border-gray-400 hover:text-gray-500 hover:bg-gray-50 transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              </button>
            )}
          </div>
          <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" multiple accept="image/*" />
        </section>

        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="w-1 h-4 bg-purple-500 rounded-full"></span>
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest">Batch Size</label>
            </div>
            <span className="text-lg font-black text-gray-900">{state.count}</span>
          </div>
          <div className="relative h-12 flex items-center px-4 bg-gray-50 rounded-2xl border border-gray-100">
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={state.count}
              onChange={(e) => setState(prev => ({ ...prev, count: parseInt(e.target.value) }))}
              className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-gray-900"
            />
          </div>
          <div className="flex justify-between mt-2 px-2">
            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Solo</span>
            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Carousel</span>
          </div>
        </section>
      </div>

      <div className="pt-8 mt-auto">
        <button
          onClick={onGenerate}
          disabled={state.isGenerating || !state.theme}
          className={`w-full py-5 rounded-[24px] font-black text-sm flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95 group overflow-hidden relative ${
            state.isGenerating || !state.theme
            ? 'bg-gray-100 text-gray-300 cursor-not-allowed border border-gray-50'
            : 'instagram-gradient text-white hover:brightness-110 shadow-orange-500/30'
          }`}
        >
          {state.isGenerating ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              ENGINE PROCESSING...
            </>
          ) : (
            <>
              <svg className="w-5 h-5 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              SYNTHESIZE FEED
            </>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
