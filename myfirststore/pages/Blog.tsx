import React from 'react';
import { Calendar, User, Tag, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockData';
import LazyImage from '../components/LazyImage';

const Blog: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Header */}
      <div className="bg-white shadow-sm mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">Our Stories</span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">rBayStore Blog</h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Expert advice, style guides, and industry news to help you stay ahead of the curve.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col h-full">
              <div className="h-56 overflow-hidden relative group">
                <LazyImage 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {post.tags.map(tag => (
                    <span key={tag} className="bg-white/90 backdrop-blur-sm text-xs font-bold px-2 py-1 rounded text-gray-800">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    {post.author}
                  </div>
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-accent transition-colors cursor-pointer">
                  {post.title}
                </h2>
                
                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="mt-auto pt-4 border-t border-gray-50">
                  <button className="text-accent font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    Read Article <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;