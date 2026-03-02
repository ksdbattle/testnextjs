"use client"; // 1. 必须声明，因为我们要处理点击事件和 Hook

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/store/useCartStore'; // 2. 引入仓库

export default function ProductCard({ product }: { product: any }) {
  // 3. 从仓库拿到“加入购物车”的方法
  const addToCart = useCartStore((state) => state.addToCart);

  // 4. 定义点击处理函数
  const handleAddToCart = (e: React.MouseEvent) => {
    // 关键点：阻止事件冒泡和默认行为
    // 这样点击按钮时，就不会触发外层 <Link> 的跳转了
    e.preventDefault(); 
    e.stopPropagation();
    
    addToCart(product);
    
    // 简单的反馈，证明点到了
    console.log('已加入购物车:', product.name);
    //alert(`${product.name} 已加入购物车`); 
  };

  return (
    <Link href={`/product/${product.id}`} className="group block h-full">
      <div className="bg-white border border-gray-100 p-4 hover:shadow-2xl hover:border-blue-100 transition-all duration-500 flex flex-col h-full relative">
        
        {/* 1. 分类标签 */}
        <div className="absolute top-2 left-2 z-10 bg-[#003366] text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-sm uppercase tracking-tighter">
          {product.category}
        </div>

        {/* 2. 图片容器 */}
        <div className="relative aspect-square mb-4 bg-[#fcfcfc] flex items-center justify-center overflow-hidden rounded-sm">
          <Image 
            src={product.image} 
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            className="object-contain p-2 group-hover:scale-110 transition-transform duration-700 ease-in-out"
            unoptimized // 如果昨天的 500 还没修好，先加上这个
          />
        </div>
        
        {/* 3. SKU */}
        <div className="flex items-center gap-1 mb-1">
          <span className="text-[10px] text-gray-400 font-medium">SKU:</span>
          <span className="text-[#003366] text-[10px] font-mono font-black uppercase tracking-widest">
            {product.sku}
          </span>
        </div>
        
        {/* 4. 产品名称 */}
        <h4 className="text-[13px] font-semibold text-gray-800 line-clamp-2 mb-4 leading-snug group-hover:text-[#003366] transition-colors uppercase">
          {product.name}
        </h4>

        {/* 5. 底部价格/动作条 */}
        <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center">
           <span className="text-red-600 font-black text-[11px] tracking-tight group-hover:underline">
             LOGIN FOR PRICE
           </span>
           
           {/* 5. 修改点：把之前的 div 换成真正的 button，并绑定事件 */}
           <button 
             onClick={handleAddToCart}
             type="button" // 显式声明为 button，防止在 form 里意外提交
             className="w-7 h-7 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-[#003366] hover:text-white transition-all duration-300 z-20"
           >
             <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
           </button>
        </div>
      </div>
    </Link>
  );
}