"use client"; // 1. 必须声明为客户端组件才能使用 Hook

import { useState, useEffect } from 'react';
import Hero from '@/components/home/Hero';
import CategoryTiles from '@/components/home/CategoryTiles';
import ProductCard from '@/components/product/ProductCard';
import { api } from '@/lib/api-client'; // 引入你的 HTTP 工具

export default function Home() {
  // 2. 定义状态
  const [products, setProducts] = useState<any[]>([]); // 存放接口返回的商品
  const [loading, setLoading] = useState(true);       // 存放加载状态
  const [error, setError] = useState<string | null>(null); // 存放错误信息

  // 3. 页面加载时请求接口
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        // 调用我们定义的假后端接口
        const data = await api.getProducts();
        setProducts(data);
      } catch (err: any) {
        setError(err.message || "Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []); // 空数组表示仅在组件挂载时执行一次

  return (
    <div className="min-h-screen">
      <main>
        {/* 2. 大海报 */}
        <Hero />

        {/* 3. 欢迎语 */}
        <div className="bg-[#f8f9fa] py-8 border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-[#003366] font-medium">
                <span className="font-bold">Happy Globals Distribution</span> - Your Trusted B2B Partner
              </p>
              <div className="flex gap-6 text-xs font-bold text-gray-500">
                <span>RELIABLE SHIPPING</span>
                <span>WHOLESALE PRICING</span>
                <span>24/7 SUPPORT</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. 分类方块网格 */}
        <CategoryTiles />

        {/* 5. 推荐产品 - 这里是核心变化区 */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-8 border-b-2 border-gray-100 pb-4">
              <div>
                <h3 className="text-2xl font-black text-[#003366] tracking-tight">FEATURED PRODUCTS</h3>
                <p className="text-gray-500 text-sm mt-1">Our most popular wholesale items this week</p>
              </div>
              <button className="text-[#003366] font-bold text-sm hover:underline flex items-center gap-1">
                VIEW ALL <span className="text-lg">→</span>
              </button>
            </div>

            {/* --- 异步渲染逻辑开始 --- */}
            
            {/* A. 加载状态：显示骨架屏或者简单的文字 */}
            {loading && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-64 bg-gray-100 animate-pulse rounded shadow-sm"></div>
                ))}
              </div>
            )}

            {/* B. 错误状态 */}
            {error && (
              <div className="py-20 text-center text-red-500 font-bold">
                Error: {error} 
                <button onClick={() => window.location.reload()} className="ml-4 underline text-blue-600">重试</button>
              </div>
            )}

            {/* C. 正常数据展示 */}
            {!loading && !error && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {/* --- 异步渲染逻辑结束 --- */}
          </div>
        </section>

        {/* 6. 底部信任背书 */}
        <section className="py-12 bg-[#003366] text-white">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h4 className="font-bold text-xl mb-2">Since 1994</h4>
              <p className="text-blue-200 text-sm">Over 30 years of excellence in global distribution.</p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-2">B2B Exclusive</h4>
              <p className="text-blue-200 text-sm">Tailored solutions for retailers and businesses.</p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-2">Global Reach</h4>
              <p className="text-blue-200 text-sm">Shipping high-quality products to over 50 countries.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}