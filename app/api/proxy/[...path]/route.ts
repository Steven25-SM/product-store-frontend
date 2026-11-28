import { NextRequest, NextResponse } from 'next/server';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// Puente entre el navegador y el backend: toma el token de la cookie httpOnly
// y lo envía al backend como "Authorization: Bearer ..."
async function handler(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const token = req.cookies.get('token')?.value;
  const hasBody = !['GET', 'HEAD'].includes(req.method);

  const res = await fetch(`${API_URL}/${path.join('/')}${req.nextUrl.search}`, {
    method: req.method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: hasBody ? await req.text() : undefined,
    cache: 'no-store',
  });

  return new NextResponse(await res.text(), {
    status: res.status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export { handler as GET, handler as POST, handler as PUT, handler as DELETE };
