// src/components/home/CategoryTiles.tsx
import React from 'react';
import Link from 'next/link';

// 模拟分类数据
const CATEGORIES = [
  { id: 1, name: 'BEVERAGES', image: 'https://images.unsplash.com/photo-1527960669566-f882ba85a4c6?w=400', count: '450+ Products' },
  { id: 2, name: 'SNACKS', image: 'https://images.unsplash.com/photo-1599490659223-e1539775a6a3?w=400', count: '320+ Products' },
  { id: 3, name: 'CANDY', image: 'https://images.unsplash.com/photo-1581798459219-318e76aecc7b?w=400', count: '210+ Products' },
  { id: 4, name: 'BAKERY', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400', count: '180+ Products' },
  { id: 5, name: 'WINE', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400', count: '95+ Products' },
  { id: 6, name: 'HOUSEHOLD', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400', count: '120+ Products' },
];

export default function CategoryTiles() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2">
          <span className="w-1.5 h-8 bg-[#003366]"></span>
          BROWSE CATEGORIES
        </h3>
        
        {/* 响应式网格：手机 1 列，平板 2 列，电脑 3 列 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} href={`/shop/${cat.name.toLowerCase()}`} className="group relative h-64 overflow-hidden rounded-lg">
              {/* 背景图 */}
              <img 
                src={cat.image} 
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* 遮罩层 */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              {/* 文字信息 */}
              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-2xl font-black tracking-tighter">{cat.name}</h4>
                <p className="text-sm text-gray-300 uppercase tracking-widest mt-1">{cat.count}</p>
                <div className="mt-4 inline-block bg-white text-black text-xs font-bold px-4 py-2 rounded-full opacity-0 -translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  VIEW ALL →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}