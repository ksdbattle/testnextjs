// src/lib/api.ts

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

interface FetchOptions extends RequestInit {
  requireAuth?: boolean; // 是否需要鉴权
}

export async function http<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { requireAuth = false, ...customConfig } = options;
  const url = `${BASE_URL}${endpoint}`;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...customConfig.headers,
  };

  // 默认配置为不缓存 (Next.js 15 的默认行为，最安全)
  let fetchConfig: RequestInit = {
    method: 'GET',
    cache: 'no-store', // 默认绝对不缓存
    ...customConfig,
    headers,
  };

  if (requireAuth) {
    // 假设未来我们从 cookies 或 headers 中获取 Token
    // headers = `Bearer ${token}`;
    
    // 【核心防护】只要是带身份认证的请求，强制清除所有缓存策略，防止数据串会！
    delete fetchConfig.next; // 删掉 next: { revalidate: ... }
    fetchConfig.cache = 'no-store'; 
  }

  try {
    const response = await fetch(url, fetchConfig);
    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
    return await response.json() as T;
  } catch (error) {
    console.error(`Fetch error on ${endpoint}:`, error);
    throw error;
  }
}