// src/components/shop/Sidebar.tsx
'use client'; // 必须加，因为有点击事件

import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

const CATEGORIES = ['Beverages', 'Snacks', 'Candy', 'Bakery'];

export default function Sidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 获取当前 URL 里的分类
  const currentCategory = searchParams.get('category');

  const handleCategoryChange = (category: string) => {
    // 逻辑：创建一个新的参数对象
    const params = new URLSearchParams(searchParams.toString());
    
    if (currentCategory === category) {
      params.delete('category'); // 如果点的是已选中的，就取消勾选
    } else {
      params.set('category', category.toLowerCase()); // 否则设置新分类
    }

    // 更新 URL，但不刷新页面
    router.push(`/shop?${params.toString()}`);
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="font-black text-[#003366] text-sm uppercase mb-4 border-b pb-2">
          Categories
        </h3>
        <ul className="space-y-2">
          {CATEGORIES.map(cat => (
            <li key={cat} className="flex items-center gap-2">
              <input 
                type="checkbox" 
                id={cat} 
                checked={currentCategory === cat.toLowerCase()}
                onChange={() => handleCategoryChange(cat)}
                className="cursor-pointer"
              />
              <label htmlFor={cat} className="text-sm text-gray-600 cursor-pointer">
                {cat}
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}