//src/components/layout/Navbar.tsx

'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search, ShoppingCart, User, Menu, X, LogOut } from 'lucide-react'; // 引入 LogOut 图标
import { useCartStore } from '@/store/useCartStore'; 
import { useAuthStore } from '@/store/useAuthStore'; // 【新加】引入登录状态仓库

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const items = useCartStore((state) => state.items);
  const toggleCart = useCartStore((state) => state.toggleCart);
  
  // 【新加】获取用户信息和退出登录方法
  const { user, logout } = useAuthStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const cartCount = items.reduce((total, item) => total + (item.quantity || 0), 0);
  const currentCategory = searchParams.get('category');

  // 处理搜索
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsOpen(false);
    }
  };

  const isActive = (path: string, category?: string) => {
    if (category) {
      return currentCategory === category.toLowerCase();
    }
    return pathname === path && !currentCategory;
  };

  const navLinkClass = (active: boolean) => 
    `h-full flex items-center transition-colors duration-200 border-b-2 ${
      active 
        ? 'text-[#003366] border-[#003366] font-black' 
        : 'text-gray-500 border-transparent hover:text-[#003366]'
    }`;

  // 【核心修复：严谨的登录跳转逻辑】
  const getLoginUrl = () => {
    // 1. 获取当前完整的查询字符串 (例如: category=snacks)
    const currentQuery = searchParams.toString();
    
    // 2. 拼装完整的当前路径 (例如: /shop?category=snacks)
    const fullCurrentPath = currentQuery 
      ? `${pathname}?${currentQuery}` 
      : pathname;

    // 3. 如果已经在登录页，逻辑保持不变，防止死循环
    if (pathname === '/login') {
      return currentQuery ? `/login?${currentQuery}` : '/login';
    }

    // 4. 返回带完整路径的重定向地址
    // 使用 encodeURIComponent 主要是为了防止 URL 里的问号引起歧义
    return `/login?redirect=${encodeURIComponent(fullCurrentPath)}`;
  };

  const loginUrl = getLoginUrl();

  return (
    <header className="w-full">
      {/* 1. 顶部公告栏 */}
      <div className="bg-[#003366] text-white text-[10px] md:text-[12px] py-2 px-4 flex justify-between items-center">
        <div className="hidden md:block uppercase tracking-tight">World Class B2B Wholesale Distribution</div>
        <div className="mx-auto md:mx-0 font-bold tracking-wide text-center px-4">
          Hi! A surprise event is on. The more you buy, the more discounts you get.
        </div>
        <div className="hidden md:block italic">Since 1994</div>
      </div>

      {/* 2. 中间主栏 */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
             <h1 className="text-xl md:text-2xl font-black text-[#003366] tracking-tighter leading-none uppercase">
              Happy Global<br />
              <span className="text-[10px] font-normal tracking-[0.2em] text-gray-400 uppercase">Distribution</span>
            </h1>
          </Link>

          {/* 搜索框 */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by name or SKU..."
              className="w-full border-2 border-gray-100 rounded-full py-2.5 px-5 outline-none focus:border-[#003366] transition-all text-sm"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#003366]">
              <Search size={18} />
            </button>
          </form>

          {/* 右侧图标 */}
          <div className="flex items-center gap-6">
            
            {/* 【核心修改：根据登录状态显示用户信息或登录链接】 */}
            {mounted && user ? (
              // 情况 A：用户已登录
              <div className="flex items-center gap-4">
                <div className="hidden lg:flex flex-col items-end leading-none">
                  <span className="text-[9px] text-gray-400 font-bold uppercase mb-1">Wholesale Member</span>
                  <span className="text-xs font-black text-[#003366] uppercase truncate max-w-[120px]">
                    {user.name}
                  </span>
                </div>
                {/* 退出按钮 */}
                <button 
                  onClick={() => {
                    logout();
                    alert("You have been signed out.");
                    router.push('/'); // 退出后跳转回首页
                  }}
                  className="flex items-center gap-1 text-gray-400 hover:text-red-600 transition-colors"
                  title="Logout"
                >
                  <LogOut size={18} />
                  <span className="hidden sm:inline text-[10px] font-bold uppercase">Logout</span>
                </button>
              </div>
            ) : (
              // 【修改点 A：电脑端登录链接】
              // 加上了 ?redirect=${pathname}，让登录页知道从哪儿跳过来的
              <Link 
                href={loginUrl} 
                className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-[#003366]"
              >
                <User size={20} />
                <span className="hidden lg:inline text-xs uppercase tracking-tight">Sign In</span>
              </Link>
            )}

            {/* 购物车图标按钮 */}
            <button 
              onClick={toggleCart} 
              className="relative text-gray-700 hover:text-[#003366] transition-transform active:scale-90"
            >
              <ShoppingCart size={24} />
              {mounted && cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold animate-in zoom-in duration-300">
                  {cartCount}
                </span>
              )}
            </button>

            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-700">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. 分类导航栏 */}
      <nav className="bg-white border-b border-gray-200 overflow-x-auto no-scrollbar">
        <div className="container mx-auto px-4 flex items-center gap-8 h-12 text-[12px] font-bold whitespace-nowrap">
          <Link href="/shop" className={navLinkClass(isActive('/shop'))}>SHOP ALL</Link>
          <Link href="/shop?category=beverages" className={navLinkClass(isActive('/shop', 'beverages'))}>BEVERAGES</Link>
          <Link href="/shop?category=snacks" className={navLinkClass(isActive('/shop', 'snacks'))}>SNACKS</Link>
          <Link href="/shop?category=candy" className={navLinkClass(isActive('/shop', 'candy'))}>CANDY</Link>
          <Link href="/shop?category=bakery" className={navLinkClass(isActive('/shop', 'bakery'))}>BAKERY</Link>
          <Link href="/shop?category=clearance" className="text-red-600 hover:underline transition-colors uppercase">Clearance</Link>
        </div>
      </nav>

      {/* 移动端菜单 */}
      {isOpen && (
        <div className="md:hidden bg-white border-b px-4 py-6 flex flex-col gap-4 text-base font-medium">
          <Link href="/shop" onClick={() => setIsOpen(false)} className="py-2">SHOP ALL</Link>
          <Link href="/shop?category=beverages" onClick={() => setIsOpen(false)} className="py-2">BEVERAGES</Link>
          <Link href="/shop?category=snacks" onClick={() => setIsOpen(false)} className="py-2">SNACKS</Link>
          
          {/* 移动端菜单里的登录/退出逻辑 */}
          {user ? (
            <button 
              onClick={() => { logout(); setIsOpen(false); router.push('/'); }} 
              className="py-2 border-t mt-2 text-red-600 text-left font-bold"
            >
              LOGOUT ({user.name})
            </button>
          ) : (
            // 使用修复后的 loginUrl
            <Link 
              href={loginUrl} 
              onClick={() => setIsOpen(false)} 
              className="py-2 border-t mt-2 font-bold"
            >
              SIGN IN
            </Link>
          )}
        </div>
      )}
    </header>
  );
}