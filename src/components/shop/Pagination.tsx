// src/components/shop/Pagination.tsx
"use client";

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  totalItems: number;
  pageSize: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ 
  totalItems, 
  pageSize, 
  currentPage, 
  onPageChange 
}: PaginationProps) {
  // 1. 计算总页数
  const totalPages = Math.ceil(totalItems / pageSize);

  // 2. 如果只有 1 页或没有商品，就不显示分页条
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 py-10">
      {/* 上一页按钮 */}
      <button 
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 border rounded bg-white hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft size={20} />
      </button>

      {/* 动态生成数字页码 */}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-10 h-10 border rounded font-bold text-sm transition-all
            ${currentPage === page 
              ? 'bg-[#003366] text-white border-[#003366] shadow-md' 
              : 'bg-white text-gray-600 hover:border-[#003366] hover:text-[#003366]'}`}
        >
          {page}
        </button>
      ))}

      {/* 下一页按钮 */}
      <button 
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 border rounded bg-white hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}