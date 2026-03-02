// src/lib/api-client.ts

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json', // 告诉后端我们发的是 JSON
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP 错误: ${response.status}`);
  }

  const result = await response.json();

  if (result.code !== 200) {
    throw new Error(result.message || '业务逻辑错误');
  }

  return result.data as T;
}

export const api = {
  // GET 请求：拉取商品列表
  getProducts: () => request<any[]>('/api/products'),

  // 新加：获取单个商品
  getProductById: async (id: string) => {
    const products = await request<any[]>('/api/products');
    return products.find(p => p.id.toString() === id);
  },
  
  // POST 请求：下订单
  // 我们手动指定 method 为 'POST'，并把数据转成字符串塞进 body
  postOrder: (orderData: any) => request<any>('/api/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  }),
};