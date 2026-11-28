import Link from 'next/link';
import { getSession } from '@/lib/server';
import LogoutButton from './LogoutButton';

export default async function Navbar() {
  const session = await getSession();

  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label="Navegación principal">
        <Link href="/" className="brand" aria-label="Product Store, inicio">
          <span className="brand-mark">P</span>
          <span>Product<span className="brand-accent">Store</span></span>
        </Link>

        <div className="nav-links">
          {session ? (
            <>
              <Link href="/#catalogo" className="nav-link">Catálogo</Link>
              {session.role === 'ADMIN' && <Link href="/admin" className="nav-link">Administración</Link>}
              <span className="user-chip">{session.nombre} <span className="role-label">{session.role}</span></span>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/login" className="nav-link">Iniciar sesión</Link>
              <Link href="/register" className="btn btn-primary nav-cta">Crear cuenta</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
