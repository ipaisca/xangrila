import React, { useState } from 'react';
import { Post } from '../types';
import { ChevronDown, Video, Image, Clock, AlertCircle, Instagram } from 'lucide-react';

interface PostCardProps {
  post: Post;
  index: number;
}

const PostCard: React.FC<PostCardProps> = ({ post, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isCountdown = post.type === 'countdown';

  const getIcon = () => {
    if (isCountdown) return <Clock className="w-5 h-5 text-red-500" />;
    if (post.format.toLowerCase().includes('reels') || post.format.toLowerCase().includes('motion')) return <Video className="w-5 h-5 text-neon-blue" />;
    return <Image className="w-5 h-5 text-purple-400" />;
  };

  return (
    <div 
      className={`
        relative group transition-all duration-300 ease-in-out mb-4
        ${isCountdown ? 'z-10' : 'z-0'}
      `}
      style={{
        animationDelay: `${index * 50}ms`
      }}
    >
      {/* Glow Effect for Countdown Posts */}
      {isCountdown && (
        <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-gold-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
      )}

      <div 
        className={`
          relative overflow-hidden rounded-xl border transition-all duration-300
          ${isCountdown 
            ? 'bg-slate-900 border-gold-500/40 shadow-lg shadow-gold-900/10' 
            : 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-800/60'
          }
        `}
      >
        {/* Header / Collapsed State */}
        <div 
          className="p-4 flex items-center justify-between cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center space-x-4 flex-1">
            {/* Custom Checkbox Appearance */}
            <div className={`
              w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
              ${isCountdown ? 'border-gold-500' : 'border-slate-600 group-hover:border-slate-500'}
            `}>
              <div className={`w-3 h-3 rounded-full bg-gold-500 ${isExpanded ? 'opacity-100' : 'opacity-0'} transition-opacity`} />
            </div>

            <div className="flex flex-col">
              <span className={`text-xs font-mono mb-1 ${isCountdown ? 'text-gold-400' : 'text-slate-400'}`}>
                {post.date}
              </span>
              <h4 className={`font-medium text-base md:text-lg ${isCountdown ? 'text-white' : 'text-slate-200'}`}>
                {post.theme}
              </h4>
            </div>
          </div>

          <div className="flex items-center space-x-3 md:space-x-6">
            <span className={`
              hidden md:inline-flex px-3 py-1 rounded-full text-xs font-medium border
              ${isCountdown 
                ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                : 'bg-slate-700/50 border-slate-600 text-slate-300'}
            `}>
              {post.format}
            </span>
            
            <div className="p-2 rounded-full bg-slate-800 border border-slate-700">
              {getIcon()}
            </div>

            <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
          </div>
        </div>

        {/* Expanded State (Accordion) */}
        <div className={`
          overflow-hidden transition-all duration-300 ease-out
          ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        `}>
          <div className="p-4 pt-0 border-t border-white/5 bg-slate-900/50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-neon-blue text-xs font-bold uppercase tracking-wider">
                  <AlertCircle className="w-3 h-3" />
                  <span>Briefing Criativo</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed bg-slate-800/50 p-3 rounded-lg border border-white/5">
                  {post.briefing}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-pink-400 text-xs font-bold uppercase tracking-wider">
                  <Instagram className="w-3 h-3" />
                  <span>Sugestão Stories</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed bg-slate-800/50 p-3 rounded-lg border border-white/5">
                  {post.stories}
                </p>
              </div>

            </div>
            
            <div className="mt-4 flex justify-end">
               <button className="text-xs text-gold-500 hover:text-gold-400 font-medium transition-colors">
                 Editar Detalhes &rarr;
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;