
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import FeedGrid from './components/FeedGrid';
import { GeneratorState, Post } from './types';
import { generatePostPlan, generateImage } from './geminiService';

const App: React.FC = () => {
  const [hasKey, setHasKey] = useState<boolean>(false);
  const [state, setState] = useState<GeneratorState>({
    theme: '',
    count: 3, 
    referenceImages: [],
    isGenerating: false,
    posts: [],
    progress: 0
  });

  useEffect(() => {
    const checkKey = async () => {
      const selected = await (window as any).aistudio.hasSelectedApiKey();
      setHasKey(selected);
    };
    checkKey();
  }, []);

  const handleOpenKeySelector = async () => {
    await (window as any).aistudio.openSelectKey();
    setHasKey(true);
  };

  const handleGenerate = async () => {
    if (!state.theme) return;

    setState(prev => ({ ...prev, isGenerating: true, progress: 5, posts: [] }));

    try {
      const plan = await generatePostPlan(state.theme, state.count, state.referenceImages);
      
      const initialPosts: Post[] = plan.map((p, idx) => ({
        id: `post-${idx}`,
        imageUrl: '',
        caption: p.caption,
        hashtags: p.hashtags,
        status: 'pending',
        prompt: p.prompt,
        imageText: p.imageText
      }));

      setState(prev => ({ ...prev, posts: initialPosts, progress: 20 }));

      const updatedPosts = [...initialPosts];
      
      for (let i = 0; i < updatedPosts.length; i++) {
        updatedPosts[i].status = 'generating';
        setState(prev => ({ ...prev, posts: [...updatedPosts] }));

        try {
          const imgUrl = await generateImage(updatedPosts[i].prompt, state.referenceImages[0]);
          updatedPosts[i].imageUrl = imgUrl;
          updatedPosts[i].status = 'done';
        } catch (err) {
          console.error(`Error generating image ${i}`, err);
          updatedPosts[i].status = 'error';
        }

        const progress = 20 + Math.floor(((i + 1) / updatedPosts.length) * 80);
        setState(prev => ({ ...prev, posts: [...updatedPosts], progress }));
      }
    } catch (error) {
      console.error("Generation failed", error);
    } finally {
      setState(prev => ({ ...prev, isGenerating: false, progress: 100 }));
    }
  };

  if (!hasKey) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden bg-white">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-100/50 blur-[120px] rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-pink-100/50 blur-[100px] rounded-full delay-700"></div>
        
        <div className="max-w-md w-full bg-white rounded-[48px] shadow-2xl shadow-gray-200 p-12 text-center border border-gray-100 relative z-10">
          <div className="w-24 h-24 instagram-gradient rounded-[32px] flex items-center justify-center mx-auto mb-10 shadow-xl rotate-12 hover:rotate-0 transition-transform duration-500">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.641.32a4 4 0 01-3.235.153L6.34 14.73l-.641-.32a6 6 0 00-3.86-.517l-2.387.477a2 2 0 00-1.022.547V4.5a2 2 0 012-2h12a2 2 0 012 2v10.928z" />
            </svg>
          </div>
          <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tighter uppercase">InstaGen Pro</h1>
          <p className="text-gray-400 text-sm font-semibold mb-10 uppercase tracking-widest leading-loose">
            High-fidelity creative orchestration powered by Nanobanana
          </p>
          <button
            onClick={handleOpenKeySelector}
            className="w-full py-5 px-8 instagram-gradient text-white rounded-[24px] font-black text-sm uppercase tracking-widest hover:brightness-110 transition-all shadow-xl active:scale-95"
          >
            Authenticate Engine
          </button>
          <div className="mt-8 flex items-center justify-center gap-2">
             <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
             <p className="text-[9px] text-gray-400 font-black uppercase tracking-[0.3em]">
               Awaiting secure handshake
             </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      <Sidebar 
        state={state} 
        setState={setState} 
        onGenerate={handleGenerate}
      />
      <main className="flex-1 overflow-y-auto max-h-screen px-6 lg:px-12 bg-gray-50/30">
        <Header progress={state.isGenerating ? state.progress : 0} />
        <div className="mt-8 max-w-[1400px] mx-auto">
          {state.posts.length === 0 && !state.isGenerating ? (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center">
              <div className="w-32 h-32 bg-white rounded-[40px] flex items-center justify-center mb-8 border border-gray-100 group hover:border-gray-200 transition-all duration-500 shadow-sm">
                <svg className="w-12 h-12 text-gray-200 group-hover:text-gray-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-black text-gray-300 uppercase tracking-tighter">System Idle</h2>
              <p className="text-gray-300 text-xs font-bold uppercase tracking-[0.3em] mt-4 max-w-xs">
                Configure your strategy to begin asset synthesis.
              </p>
            </div>
          ) : (
            <FeedGrid posts={state.posts} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
