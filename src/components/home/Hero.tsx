// src/components/home/Hero.tsx
import React from 'react';

export default function Hero() {
  return (
    // 1.这里加了 bg-[#003366]，图片加载不出来时显示蓝色背景，保证文字可见
    <section className="relative w-full h-[300px] md:h-[450px] bg-[#003366] overflow-hidden">
      
      {/* 2. 背景图片 - 换成了更稳定的占位图链接 */}
      <img 
        src="https://placehold.co/1600x900/1e293b/FFFFFF/png?text=Warehouse+Image" 
        alt="B2B Warehouse"
        className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
      />
      
      {/* 文字内容覆盖层 (保持不变) */}
      <div className="absolute inset-0 flex items-center z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-xl text-white">
            <h2 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
              WORLD CLASS <br />
              <span className="text-[#ffcc00]">B2B WHOLESALE</span>
            </h2>
            <p className="text-lg md:text-xl mb-8 font-light text-gray-100">
              Supplying the finest international snacks, beverages, and household goods since 1994.
            </p>
            <div className="flex gap-4">
              <button className="bg-[#003366] border border-white hover:bg-white hover:text-[#003366] text-white px-8 py-3 rounded-sm font-bold transition-all duration-300">
                SHOP NOW
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-[#003366] text-white px-8 py-3 rounded-sm font-bold transition-all duration-300">
                LEARN MORE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}