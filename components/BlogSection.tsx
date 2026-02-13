
import React from 'react';

export const BlogSection: React.FC = () => {
  const posts = [
    {
      title: '2024 California Smog Law Changes Explained',
      excerpt: 'New exemptions, tighter standards, and what they mean for your vehicle registration this year.',
      image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800',
      category: 'Regulations'
    },
    {
      title: '5 Signs Your Car Will Fail a Smog Test',
      excerpt: 'Spot the warning signs early and save money on repairs before your next emissions check.',
      image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=800',
      category: 'Tips'
    },
    {
      title: 'How Catalytic Converters Affect Emissions',
      excerpt: 'Understanding the critical role your catalytic converter plays in passing smog and protecting air quality.',
      image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=800',
      category: 'Education'
    }
  ];

  return (
    <section id="blog" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-[#e63946] font-bold uppercase tracking-[0.3em] text-xs block mb-4">Emissions Insights</span>
            <h2 className="text-4xl md:text-5xl font-oswald font-bold uppercase">Latest <span className="text-[#e63946]">News</span></h2>
          </div>
          <a href="#" className="mt-4 md:mt-0 text-sm font-bold uppercase tracking-widest text-white/60 hover:text-[#e63946] transition-colors border-b border-[#e63946]/20 pb-1">
            View All Articles
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <div key={idx} className="group bg-[#111111] overflow-hidden border border-white/5 hover:border-[#e63946]/30 transition-all duration-500">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute top-4 left-4 bg-[#e63946] text-white text-[10px] font-black uppercase px-3 py-1 tracking-widest">
                  {post.category}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-oswald font-bold uppercase mb-4 group-hover:text-[#e63946] transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e63946] group-hover:translate-x-2 transition-transform inline-flex items-center">
                  Read More <span className="ml-2">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
