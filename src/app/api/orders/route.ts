// src/app/api/orders/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  console.log('【后端订单系统】收到新订单:', body);

  await new Promise(r => setTimeout(r, 1000));

  return NextResponse.json({
    code: 200,
    data: { orderId: `HB2B-${Date.now()}` },
    message: "Order placed successfully!"
  });
}