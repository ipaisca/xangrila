import React from 'react';
import { Post, TabID } from '../types';
import PostCard from './PostCard';

interface CalendarViewProps {
  posts: Post[];
  activeTab: TabID;
}

const CalendarView: React.FC<CalendarViewProps> = ({ posts, activeTab }) => {
  const filteredPosts = posts.filter(post => {
    if (activeTab === 'overview' || activeTab === 'all') return true;
    return post.phase === activeTab;
  });

  return (
    <div className="space-y-1 animate-fade-in-up">
      {filteredPosts.length === 0 ? (
        <div className="text-center py-20 text-slate-500">
          <p>Nenhum post encontrado para esta fase.</p>
        </div>
      ) : (
        filteredPosts.map((post, index) => (
          <PostCard key={`${post.date}-${index}`} post={post} index={index} />
        ))
      )}
    </div>
  );
};

export default CalendarView;