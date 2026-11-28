import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Product, ApiResponse } from '@/types/product';
import { serverFetch } from '@/lib/server';
import { getProductImage } from '@/lib/product-image';
import ProductImage from '@/components/ProductImage';

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await serverFetch(`/products/${id}`);
    if (!res.ok) return null;

    const data: ApiResponse<Product> = await res.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container-x">
      <Link href="/" className="back">← Volver a productos</Link>

      <div className="glass detail">
        <ProductImage
          src={getProductImage(product)}
          alt={product.nombre}
          className="detail-img"
          loading="eager"
        />

        <div className="detail-body">
          <span className="badge">{product.Category?.nombre ?? 'Sin categoría'}</span>
          <h1 className="title">{product.nombre}</h1>
          <p className="price" style={{ fontSize: '2.2rem' }}>S/ {Number(product.precio).toFixed(2)}</p>

          {product.descripcion && (
            <div style={{ marginTop: 20 }}>
              <h2 style={{ fontWeight: 700, marginBottom: 6 }}>Descripción</h2>
              <p className="muted">{product.descripcion}</p>
            </div>
          )}

          <p className="muted" style={{ marginTop: 24, fontSize: '0.85rem' }}>
            ID del producto: {product.id}
          </p>
        </div>
      </div>
    </div>
  );
}
