// src/app/shop/loading.tsx
import React from 'react';

export default function ShopLoading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-8">
        {/* 左侧筛选栏占位 (保留你旧版的完美布局) */}
        <div className="w-64 h- bg-gray-200 animate-pulse hidden md:block rounded-lg border"></div>
        
        {/* 右侧产品网格占位 */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* 使用新版的 B2B 详细卡片样式 */}
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="border rounded-lg p-4 shadow-sm bg-white">
                <div className="aspect-square bg-gray-200 animate-pulse rounded-md mb-4"></div>
                <div className="h-5 bg-gray-200 animate-pulse rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 animate-pulse rounded w-1/2 mb-4"></div>
                <div className="h-10 bg-gray-200 animate-pulse rounded w-full mt-auto"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}