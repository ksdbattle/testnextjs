// app/api/products/route.ts
import { NextResponse } from 'next/server';

const generateProducts = () => {
  const products = [];
  const categories = ['beverages', 'snacks', 'candy', 'bakery'];
  
  // 为每个分类生成 8 个商品，总共 32 个
  categories.forEach((cat) => {
    for (let i = 1; i <= 8; i++) {
      const id = products.length + 1;
      products.push({
        id: id,
        sku: `${cat.slice(0, 3).toUpperCase()}-${100 + i}`,
        category: cat,
        name: `Premium ${cat.charAt(0).toUpperCase() + cat.slice(1)} Item ${i}`,
        price: Math.floor(Math.random() * 50) + 10, // 10-60 随机价
        // 使用 Unsplash 的关键词搜索功能，确保图跟分类对得上
        image: `https://images.unsplash.com/photo-${getPhotoId(cat, i)}?q=80&w=800`,
        description: `High-quality wholesale ${cat} product for professional B2B distribution. Batch number ${id}.`
      });
    }
  });
  return products;
};

// 辅助函数：提供一些稳定的 Unsplash ID，防止 404
function getPhotoId(cat: string, i: number) {
  const ids: any = {
    beverages: ['1509042239860-f550ce710b93', '1551028150-64b9f398f678', '1544145945-f904253d0c7b', '1495474472287-4d71bcdd2085', '1513558161293-cdaf765ed2fd', '1559496417-e7f25cb247f3', '1514362545857-3bc16c4c7d1b', '1527661591475-527312dd65f5'],
    snacks: ['1566478989037-eec170784d0b', '1514733670139-4d87a1941d55', '15994906592fa-32200318537c', '1618376139413-02621973c7b7', '1534127391957-3a815eb2014a', '1600952841320-db92ec4047ca', '1592599525890-c4ba9d59bc6b', '1553452118-621e1f860f43'],
    candy: ['1511381939415-e44015466834', '1581798459219-318e76aecc7b', '1533900298318-6b8da08a523e', '1481391323113-909c8283ee44', '1582208942764-94b7cf824043', '1525059696034-476775b3169a', '1575224300306-1b8da5bb0e5e', '1452265338651-367a51846287'],
    bakery: ['1555507036-ab1f4038808a', '1589367920969-bb8e0b7b5ce3', '1509440159596-0249088772ff', '1484156811203-7ad232252952', '1517433670267-08bbd4be890f', '1558961363-fa2f928240c3', '1534620808146-d33bb39128b2', '1515443961218-1523678885b8'],
  };
  return ids[cat][i-1];
}

const mockProducts = generateProducts();

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 800)); 
  return NextResponse.json({
    code: 200,
    data: mockProducts,
    message: "success"
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  console.log('【后端收到订单】:', body);

  // 模拟业务处理延迟
  await new Promise(r => setTimeout(r, 1000));

  return NextResponse.json({
    code: 200,
    data: { orderId: `HB2B-${Date.now()}` },
    message: "Order placed successfully!"
  });
}