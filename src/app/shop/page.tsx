// src/app/shop/page.tsx
"use client";

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Sidebar from '@/components/shop/Sidebar';
import ProductCard from '@/components/product/ProductCard';
import Pagination from '@/components/shop/Pagination';
import { api } from '@/lib/api-client';
import { Loader2, SlidersHorizontal } from 'lucide-react';

export default function ShopPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // --- 分页相关状态 ---
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4; // 每页显示 4 个商品，因为我们一共有 8 个商品，这样刚好能分 2 页测试

  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get('category');
  const searchQuery = searchParams.get('search');

  // 1. 初始化加载全量数据
  useEffect(() => {
    const loadAllProducts = async () => {
      setLoading(true);
      try {
        const data = await api.getProducts();
        setProducts(data);
      } catch (err) {
        console.error("加载商品失败:", err);
      } finally {
        setLoading(false);
      }
    };
    loadAllProducts();
  }, []);

  // 2. 过滤逻辑：只要分类、搜索词、或原始数据变了，就重新过滤
  useEffect(() => {
    let result = [...products];

    if (selectedCategory) {
      result = result.filter(p => 
        p.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.sku?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(result);
    setCurrentPage(1); // 【关键】每次过滤条件变了，必须把页码重置回第 1 页
  }, [selectedCategory, searchQuery, products]);

  // 3. 【分页核心】从过滤后的结果中切出当前页要显示的商品
  // Java 逻辑: list.subList(fromIndex, toIndex)
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + pageSize);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="container mx-auto px-4 py-8 flex-grow">
        <div className="flex flex-col md:flex-row gap-8">
          
          <aside className="w-full md:w-64 flex-shrink-0">
            <Sidebar />
          </aside>

          <main className="flex-1">
            {/* 顶部的统计条 */}
            <div className="bg-white p-4 border mb-6 flex justify-between items-center text-sm shadow-sm rounded">
              {loading ? (
                <div className="flex items-center gap-2 text-gray-400 font-medium italic">
                  <Loader2 size={16} className="animate-spin" /> 正在同步商城数据...
                </div>
              ) : (
                <div>
                  Showing <span className="font-bold text-[#003366]">{filteredProducts.length}</span> results
                  {searchQuery && (
                    <span> for "<span className="text-blue-600 font-bold">{searchQuery}</span>"</span>
                  )}
                  {selectedCategory && (
                    <span> in <span className="text-blue-600 font-bold uppercase">{selectedCategory}</span></span>
                  )}
                </div>
              )}
              <div className="hidden md:flex items-center gap-2 text-gray-500 text-xs font-bold uppercase">
                <SlidersHorizontal size={14} /> Sort By: Default
              </div>
            </div>

            {/* 产品网格：显示切割后的 paginatedProducts */}
            {loading ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-64 bg-gray-200 animate-pulse rounded"></div>
                ))}
              </div>
            ) : paginatedProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white border rounded">
                <p className="text-gray-400 font-bold">No products found matching your criteria.</p>
              </div>
            )}

            {/* 分页组件：传入真实参数 */}
            {!loading && (
              <Pagination 
                totalItems={filteredProducts.length}
                pageSize={pageSize}
                currentPage={currentPage}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 0, behavior: 'smooth' }); // 翻页后平滑滚到顶部
                }}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}