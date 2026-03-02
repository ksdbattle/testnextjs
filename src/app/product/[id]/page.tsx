"use client"; // 1. 必须是客户端组件

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, ShoppingCart, Loader2 } from 'lucide-react';
import { api } from '@/lib/api-client';
import { useCartStore } from '@/store/useCartStore';
import ProductCard from '@/components/product/ProductCard';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // 拿到 Zustand 的方法
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { id } = await params;
        // 1. 从 API 获取当前产品
        const currentProduct = await api.getProductById(id);
        setProduct(currentProduct);

        // 2. 获取相关产品（同类目）
        if (currentProduct) {
          const all = await api.getProducts();
          const related = all
            .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
            .slice(0, 4);
          setRelatedProducts(related);
        }
      } catch (err) {
        console.error("加载失败", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [params]);

  // 加载中状态
  if (loading) return (
    <div className="h-screen flex items-center justify-center text-[#003366]">
      <Loader2 className="animate-spin" size={48} />
    </div>
  );

  if (!product) return <div className="py-20 text-center uppercase font-bold text-red-500">Product Not Found</div>;

  return (
    <div className="min-h-screen bg-white">
      {/* 面包屑导航 */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4 py-3 flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-blue-600">HOME</Link>
          <ChevronRight size={12} />
          <Link href="/shop" className="hover:text-blue-600 uppercase">Shop</Link>
          <ChevronRight size={12} />
          <span className="text-gray-900 font-medium truncate uppercase">{product.name}</span>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-12 mb-20">
          {/* 左侧：产品大图 */}
          <div className="flex-1">
            <div className="border rounded-lg p-8 bg-white sticky top-24">
              <div className="relative w-full aspect-square overflow-hidden rounded">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill
                  className="object-contain hover:scale-105 transition-transform duration-500"
                  priority 
                  unoptimized // 暂时解决 500 图片问题
                />
              </div>
            </div>
          </div>

          {/* 右侧：产品信息 */}
          <div className="flex-1">
            <p className="text-[#003366] font-bold text-sm mb-2">{product.category?.toUpperCase()}</p>
            <h1 className="text-3xl font-black text-gray-900 leading-tight mb-2 uppercase">{product.name}</h1>
            <p className="text-gray-400 text-xs mb-6 font-mono font-bold">SKU: {product.sku || 'N/A'}</p>
            
            {/* 核心改动：把 B2B 价格提示和加入购物车逻辑结合 */}
            <div className="bg-gray-50 border p-6 rounded-lg mb-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-black text-[#003366]">${product.price}</span>
                <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-1 rounded font-bold uppercase">Wholesale Price</span>
              </div>
              
              <div className="flex gap-4">
                {/* 加入购物车按钮 */}
                <button 
                  onClick={() => addToCart(product)}
                  className="flex-1 bg-[#003366] text-white py-4 rounded font-bold hover:bg-blue-800 transition-all uppercase text-sm tracking-widest flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={18} /> Add To Cart
                </button>
                
                {/* 登录提示按钮 */}
                <Link 
                  href="/login"
                  className="px-6 py-4 border-2 border-[#003366] text-[#003366] font-bold rounded hover:bg-gray-100 text-sm uppercase transition-colors"
                >
                  Login
                </Link>
              </div>
              <p className="text-gray-400 text-[10px] mt-4 italic text-center">Tax and shipping calculated at checkout.</p>
            </div>

            <div className="prose prose-sm text-gray-600 max-w-none">
              <p className="font-bold text-gray-800 mb-2 uppercase">Description</p>
              <p>{product.description || "High-quality wholesale product sourced globally for professional distribution."}</p>
            </div>
          </div>
        </div>

        {/* 相关产品部分 */}
        {relatedProducts.length > 0 && (
          <section className="border-t pt-16">
            <h3 className="text-xl font-black text-[#003366] tracking-tight uppercase mb-8">Related Products</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}