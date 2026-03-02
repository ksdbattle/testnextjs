"use client";

import { useState } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore'; 
import { useRouter } from 'next/navigation';       
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { api } from '@/lib/api-client';

export default function CartDrawer() {
  const { items, isCartOpen, toggleCart, removeFromCart, updateQuantity, clearCart } = useCartStore();
  const { user } = useAuthStore(); 
  const router = useRouter();      
  
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // 计算总价
  const total = items.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  // 处理结算的方法
  const handleCheckout = async () => {
    if (items.length === 0) return;

    // --- 【核心修复逻辑：全路径登录拦截】 ---
    if (!user) {
      alert("⚠️ Wholesale Access Only: Please sign in to place your order.");
      
      // 1. 获取完整的当前地址（路径 + 问号后面的参数）
      // 例如：/shop?category=snacks
      const fullPath = window.location.pathname + window.location.search;
      
      // 2. 关闭侧边栏
      toggleCart();         
      
      // 3. 跳转到登录页，并使用 encodeURIComponent 对路径进行转义
      // 这样跳转后的地址会像这样：/login?redirect=%2Fshop%3Fcategory%3Dsnacks
      router.push(`/login?redirect=${encodeURIComponent(fullPath)}`); 
      return;               
    }

    try {
      setIsCheckingOut(true);

      // 1. 调用 POST 接口
      const result = await api.postOrder({
        items: items,
        total: total,
        userId: user.id 
      });

      // 2. 结算成功处理
      alert(`✅ Order Success! Order ID: ${result.orderId}`);
      clearCart();  
      toggleCart(); 
      
    } catch (err: any) {
      alert(`❌ Checkout failed: ${err.message}`);
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* 1. 背景遮罩 */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300" 
        onClick={toggleCart} 
      />

      {/* 2. 侧边栏主体 */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* 头部 */}
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-lg font-black text-[#003366] flex items-center gap-2">
            <ShoppingBag size={20} /> YOUR CART ({items.length})
          </h2>
          <button onClick={toggleCart} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* 商品列表区 */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <ShoppingBag size={48} className="mb-4 opacity-20" />
              <p>Your cart is empty</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 border-b pb-4">
                <div className="w-20 h-20 relative bg-gray-100 rounded flex-shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-contain p-1" unoptimized />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-gray-800 line-clamp-1">{item.name}</h4>
                  <p className="text-[#003366] font-bold mt-1">${item.price}</p>
                  
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center border rounded-lg overflow-hidden w-fit shadow-sm">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)} 
                        className="p-2 hover:bg-gray-100 active:bg-gray-200 transition-colors border-r"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center text-sm font-bold bg-white">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)} 
                        className="p-2 hover:bg-gray-100 active:bg-gray-200 transition-colors border-l"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-[11px] text-red-500 font-bold hover:underline uppercase"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* 底部结算区 */}
        {items.length > 0 && (
          <div className="p-6 border-t bg-gray-50 space-y-4">
            <div className="flex justify-between items-center text-xl font-black">
              <span>TOTAL</span>
              <span className="text-[#003366]">${total.toFixed(2)}</span>
            </div>
            
            <button 
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className={`w-full text-white py-4 font-bold uppercase tracking-widest shadow-lg transition-all active:scale-[0.98]
                ${isCheckingOut 
                  ? 'bg-gray-400 cursor-not-allowed italic' 
                  : 'bg-[#003366] hover:bg-blue-800'
                }`}
            >
              {isCheckingOut ? 'Processing Order...' : 'Proceed to Checkout'}
            </button>
            
            {!user && (
              <p className="text-center text-[10px] text-orange-600 font-bold uppercase">
                * Sign in required for wholesale checkout
              </p>
            )}
            
            <p className="text-center text-[10px] text-gray-400">Shipping and taxes calculated at checkout</p>
          </div>
        )}
      </div>
    </div>
  );
}