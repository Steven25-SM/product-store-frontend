import { NextResponse } from 'next/server';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export async function POST(req: Request) {
  const body = await req.json();

  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();

  if (!res.ok || !data.success) {
    return NextResponse.json(data, { status: res.status });
  }

  // Guardamos el token en una cookie httpOnly: el JavaScript del navegador no puede leerla
  const response = NextResponse.json({
    success: true,
    message: data.message,
    data: { user: data.data.user },
  });
  response.cookies.set('token', data.data.token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 8, // 8 horas (igual que el JWT)
  });

  return response;
}
