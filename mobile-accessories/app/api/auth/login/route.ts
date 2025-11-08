import { NextRequest, NextResponse } from 'next/server';
import { readData } from '@/lib/db';
import { User } from '@/lib/types';

export async function POST(request: NextRequest) {
  const { username, password } = await request.json();
  const users = readData('users.json');
  
  const user = users.find(
    (u: User) => u.username === username && u.password === password
  );
  
  if (!user) {
    return NextResponse.json(
      { error: 'اسم المستخدم أو كلمة المرور غير صحيحة' },
      { status: 401 }
    );
  }
  
  const response = NextResponse.json({
    success: true,
    user: { id: user.id, username: user.username, role: user.role },
  });
  
  response.cookies.set('admin_session', user.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24, // 24 hours
  });
  
  return response;
}
