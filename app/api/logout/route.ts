import { NextResponse } from 'next/server';

export async function POST() {
  const response = NextResponse.json({ success: true, message: 'Sesión cerrada', data: null });
  response.cookies.delete('token');
  return response;
}
