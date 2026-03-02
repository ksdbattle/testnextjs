// src/app/login/page.tsx

"use client";

import React, { useState, Suspense } from 'react'; // 引入 Suspense 防止 Next.js 报错
import { useRouter, useSearchParams } from 'next/navigation'; // 1. 引入 useSearchParams
import { useAuthStore } from '@/store/useAuthStore';
import { Loader2, Lock, User } from 'lucide-react';

// Next.js 15 强制要求：在客户端组件中使用 useSearchParams 最好包裹在 Suspense 中
// 为了代码简洁，我直接在内部处理逻辑
function LoginContent() {
  const [username, setUsername] = useState('admin'); 
  const [password, setPassword] = useState('123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const router = useRouter();
  const searchParams = useSearchParams(); // 2. 获取 URL 参数
  const setAuth = useAuthStore((state) => state.setAuth);

  // 3. 获取重定向目标，如果没有则默认跳转到首页 '/' 或 '/shop'
  const redirectPath = searchParams.get('redirect') || '/shop';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response: any = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      }).then(res => res.json());

      if (response.code === 200) {
        // 存入 Zustand
        setAuth(response.data.user, response.data.token);
        
        // 成功反馈
        console.log(`Login successful, redirecting to: ${redirectPath}`);
        
        // 4. 跳转回来源页面
        router.push(redirectPath);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError("Server connection failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 py-20 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-10 border border-gray-100">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-[#003366] uppercase tracking-tighter italic leading-none">
            Happy Global
          </h1>
          <p className="text-gray-400 text-[10px] mt-2 font-bold uppercase tracking-[0.2em]">
            B2B Wholesale Portal
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-black text-gray-500 uppercase mb-2 ml-1">Username</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <User size={18} />
              </span>
              <input 
                type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#003366] focus:bg-white transition-all text-sm"
                placeholder="Enter admin"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-gray-500 uppercase mb-2 ml-1">Password</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <Lock size={18} />
              </span>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#003366] focus:bg-white transition-all text-sm"
                placeholder="Enter 123"
                required
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 text-red-500 text-[11px] font-bold p-3 rounded-lg text-center border border-red-100 animate-shake">
              {error}
            </div>
          )}

          <button 
            disabled={loading}
            className="w-full bg-[#003366] text-white py-4 rounded-lg font-black uppercase tracking-widest hover:bg-blue-800 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin" /> : 'Sign In To Portal'}
          </button>
        </form>

        <p className="mt-8 text-center text-[10px] text-gray-400 uppercase font-medium leading-relaxed">
          Authorized Personnel Only. <br/>
          All access attempts are monitored and logged.
        </p>
      </div>
    </div>
  );
}

// 导出被 Suspense 包裹的组件，这是 Next.js 推荐的稳妥做法
export default function LoginPage() {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>}>
      <LoginContent />
    </Suspense>
  );
}