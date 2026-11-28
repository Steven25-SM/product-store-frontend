import { cookies } from 'next/headers';
import { decodeJwt } from 'jose';

export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export interface Session {
  id: number;
  nombre: string;
  email: string;
  role: 'ADMIN' | 'CUSTOMER';
  token: string;
}

// Lee la cookie "token" y devuelve los datos del usuario (solo para mostrar en la UI;
// la seguridad real la hace el middleware y el backend)
export async function getSession(): Promise<Session | null> {
  const token = (await cookies()).get('token')?.value;
  if (!token) return null;

  try {
    const p = decodeJwt(token);
    return {
      id: p.id as number,
      nombre: p.nombre as string,
      email: p.email as string,
      role: p.role as 'ADMIN' | 'CUSTOMER',
      token,
    };
  } catch {
    return null;
  }
}

// fetch al backend desde el servidor, enviando el token del usuario
export async function serverFetch(path: string) {
  const session = await getSession();
  return fetch(`${API_URL}${path}`, {
    cache: 'no-store',
    headers: session ? { Authorization: `Bearer ${session.token}` } : {},
  });
}
