// src/app/api/login/route.ts
import { NextResponse } from 'next/server';

// 模拟数据库里的用户
const MOCK_USER = {
  id: 'user_99',
  username: 'admin',
  password: '123', // 真实开发绝对不能明文！
  name: 'Global Buyer Alpha',
  company: 'Happy Retailers Inc.'
};

export async function POST(request: Request) {
  const body = await request.json();
  const { username, password } = body;

  // 1. 模拟校验逻辑
  if (username === MOCK_USER.username && password === MOCK_USER.password) {
    // 2. 模拟生成 JWT (这里我们简单用 Base64 模拟一个，真实环境会用 jsonwebtoken 库)
    const fakeJwt = btoa(JSON.stringify({ id: MOCK_USER.id, exp: Date.now() + 86400000 }));

    return NextResponse.json({
      code: 200,
      message: "Login Success",
      data: {
        token: fakeJwt,
        user: {
          id: MOCK_USER.id,
          name: MOCK_USER.name,
          company: MOCK_USER.company
        }
      }
    });
  }

  // 3. 校验失败
  return NextResponse.json({
    code: 401,
    message: "Invalid username or password"
  }, { status: 401 });
}