import Link from 'next/link';
import { Product, Category, ApiResponse } from '@/types/product';
import { serverFetch } from '@/lib/server';
import { getProductImage } from '@/lib/product-image';
import ProductImage from '@/components/ProductImage';

async function getProducts(categoryId?: string): Promise<Product[]> {
  try {
    const query = categoryId ? `?categoryId=${encodeURIComponent(categoryId)}` : '';
    const res = await serverFetch(`/products${query}`);
    if (!res.ok) return [];
    const data: ApiResponse<Product[]> = await res.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

async function getCategories(): Promise<Category[]> {
  try {
    const res = await serverFetch('/categories');
    if (!res.ok) return [];
    const data: ApiResponse<Category[]> = await res.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

export default async function HomePage({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
  const { categoria } = await searchParams;
  const [products, categories] = await Promise.all([getProducts(categoria), getCategories()]);

  return (
    <div className="home-content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> TECNOLOGÍA QUE TE ACOMPAÑA</span>
          <h1 id="hero-title">Todo lo que necesitas para <span>conectar, crear y jugar.</span></h1>
          <p>En Product Store reunimos tecnología y accesorios para estudiar, trabajar y disfrutar. Encuentra tus productos favoritos en un solo lugar.</p>
          <div className="hero-actions">
            <Link href="#catalogo" className="btn btn-primary">Explorar catálogo <span aria-hidden="true">→</span></Link>
            <span className="hero-note">Productos seleccionados · Precios en soles</span>
          </div>
          <div className="hero-stats">
            <div><strong>{products.length.toString().padStart(2, '0')}+</strong><span>Productos</span></div>
            <div><strong>{categories.length.toString().padStart(2, '0')}</strong><span>Categorías</span></div>
            <div><strong>100%</strong><span>Experiencia simple</span></div>
          </div>
        </div>
        <div className="hero-visual">
          {/* Imagen local generada para la identidad visual de Product Store */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/product-store-hero.png" alt="Espacio de trabajo con laptop, audífonos y accesorios tecnológicos" className="hero-image" />
          <div className="hero-image-caption"><span className="caption-icon">✦</span><span><strong>Tu próximo favorito</strong><small>Está a un clic de distancia</small></span></div>
        </div>
      </section>

      <section id="catalogo" className="catalog-section">
        <div className="section-heading">
          <div><span className="eyebrow">DESCUBRE PRODUCT STORE</span><h2>Explora nuestro catálogo</h2><p>Encuentra el equipo ideal para acompañar tus ideas.</p></div>
          <span className="catalog-count">{products.length} productos disponibles</span>
        </div>

        <div className="chips" aria-label="Filtrar por categoría">
          <Link href="/#catalogo" className={`chip ${!categoria ? 'chip-active' : ''}`}>Todos</Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/?categoria=${c.id}#catalogo`} className={`chip ${categoria === String(c.id) ? 'chip-active' : ''}`}>{c.nombre}</Link>
          ))}
        </div>

        {products.length === 0 ? (
          <div className="empty"><span className="empty-icon">⌕</span><h3>No encontramos productos</h3><p>Prueba seleccionando otra categoría o vuelve más tarde.</p></div>
        ) : (
          <div className="grid-products">
            {products.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`} className="product-card">
                <div className="product-media">
                  <ProductImage src={getProductImage(product)} alt={product.nombre} className="product-img" loading="lazy" />
                  <span className="product-view">Ver producto <span aria-hidden="true">↗</span></span>
                </div>
                <div className="product-body">
                  <span className="badge">{product.Category?.nombre ?? 'Sin categoría'}</span>
                  <h3 className="product-name">{product.nombre}</h3>
                  <p className="price">S/ {Number(product.precio).toFixed(2)}</p>
                  {product.descripcion && <p className="clamp-2">{product.descripcion}</p>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
