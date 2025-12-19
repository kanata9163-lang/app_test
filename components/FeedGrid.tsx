
import React from 'react';
import { Post } from '../types';

interface FeedGridProps {
  posts: Post[];
}

const FeedGrid: React.FC<FeedGridProps> = ({ posts }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-12">
      {posts.map((post, index) => (
        <PostCard key={post.id} post={post} index={index} />
      ))}
    </div>
  );
};

const PostCard: React.FC<{ post: Post; index: number }> = ({ post, index }) => {
  const isGenerating = post.status === 'generating';
  const isError = post.status === 'error';

  return (
    <div 
      className="bg-white rounded-[40px] overflow-hidden flex flex-col group hover:shadow-2xl hover:shadow-gray-200 hover:-translate-y-2 transition-all duration-500 border border-gray-100 shadow-sm"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative aspect-square bg-gray-50">
        <div className="absolute top-6 left-6 z-10 flex items-center gap-2">
          <div className="bg-white/90 backdrop-blur-xl text-gray-900 text-[10px] font-black px-3 py-1.5 rounded-full border border-gray-200 uppercase tracking-widest shadow-sm">
            Phase {index + 1}
          </div>
        </div>
        
        {post.imageUrl ? (
          <div className="relative w-full h-full overflow-hidden">
            <img 
              src={post.imageUrl} 
              alt="Engineered Post" 
              className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
               <div className="w-full">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-2">Original Prompt</p>
                  <p className="text-xs text-gray-700 line-clamp-3 font-medium leading-relaxed italic">
                    "{post.prompt}"
                  </p>
               </div>
            </div>
          </div>
        ) : (
          <div className={`w-full h-full flex flex-col items-center justify-center p-8 text-center relative ${isGenerating ? 'scanning' : ''}`}>
            {isGenerating ? (
              <div className="flex flex-col items-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 border-[3px] border-gray-100 rounded-[28px]"></div>
                  <div className="absolute inset-0 w-20 h-20 border-[3px] border-orange-500 border-t-transparent rounded-[28px] animate-spin"></div>
                </div>
                <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-1">Synthesizing</h3>
                <p className="text-[9px] text-gray-400 uppercase tracking-[0.2em]">Neural Rendering in progress</p>
              </div>
            ) : isError ? (
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4 border border-red-100">
                  <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <p className="text-sm font-black text-red-500 uppercase tracking-widest">Sync Error</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="w-16 h-16 bg-white rounded-[24px] flex items-center justify-center mx-auto border border-gray-100 rotate-12 group-hover:rotate-0 transition-transform duration-500 shadow-sm">
                   <svg className="w-8 h-8 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[9px] font-black text-gray-300 uppercase tracking-[0.4em] mb-3">Planned Layout</p>
                  <p className="text-sm font-bold text-gray-800 leading-relaxed max-w-[200px] mx-auto">
                    {post.imageText}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
        
        {post.status === 'done' && (
          <div className="absolute top-6 right-6 bg-emerald-500 text-white p-2 rounded-2xl shadow-lg shadow-emerald-200 transform hover:scale-110 transition-transform">
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>

      <div className="p-8 flex flex-col flex-1 relative bg-white">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-xl instagram-gradient p-[1.5px] shadow-sm">
            <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center overflow-hidden">
               <img src={`https://picsum.photos/50/50?sig=${index + 100}`} alt="AI Agent" className="w-full h-full object-cover" />
            </div>
          </div>
          <div>
            <span className="text-xs font-black text-gray-900 tracking-tight block">GENERATIVE_CORE</span>
            <span className="text-[8px] font-bold text-gray-400 uppercase tracking-[0.2em]">Validated Output</span>
          </div>
        </div>

        <p className="text-xs text-gray-500 line-clamp-3 mb-6 leading-relaxed font-medium">
          {post.caption || "Awaiting architectural layout..."}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {post.hashtags.slice(0, 3).map((tag, i) => (
            <span key={i} className="text-[9px] font-black text-gray-400 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 uppercase tracking-widest hover:bg-gray-100 transition-colors cursor-default">
              #{tag}
            </span>
          ))}
        </div>

        {post.imageUrl && (
          <button 
            onClick={() => {
              const link = document.createElement('a');
              link.href = post.imageUrl;
              link.download = `synth-post-${index + 1}.png`;
              link.click();
            }}
            className="mt-8 w-full py-4 bg-gray-900 text-white rounded-2xl text-xs font-black hover:bg-black transition-all shadow-xl flex items-center justify-center gap-2 group/btn"
          >
            <svg className="w-4 h-4 group-hover/btn:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            EXTRACT ASSET
          </button>
        )}
      </div>
    </div>
  );
};

export default FeedGrid;
