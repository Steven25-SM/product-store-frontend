'use client';

import { useState, useEffect } from 'react';
import { Product, Category, ApiResponse } from '@/types/product';
import { getProductImage } from '@/lib/product-image';
import ProductImage from '@/components/ProductImage';

// Todas las llamadas pasan por el puente /api/proxy (usa el token de la cookie)
const API_URL = '/api/proxy';

const emptyForm = { nombre: '', precio: '', descripcion: '', CategoryId: '', ImageUrl: '' };

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/products`);
      const data: ApiResponse<Product[]> = await res.json();
      if (data.success) setProducts(data.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_URL}/categories`);
      const data: ApiResponse<Category[]> = await res.json();
      if (data.success) setCategories(data.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProducts();
    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingId
      ? `${API_URL}/products/${editingId}`
      : `${API_URL}/products`;
    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: formData.nombre,
          precio: parseFloat(formData.precio),
          descripcion: formData.descripcion || undefined,
          CategoryId: formData.CategoryId ? Number(formData.CategoryId) : null,
          ImageUrl: formData.ImageUrl || null,
        }),
      });

      if (res.ok) {
        setFormData(emptyForm);
        setEditingId(null);
        fetchProducts();
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleEdit = (product: Product) => {
    setFormData({
      nombre: product.nombre,
      precio: product.precio.toString(),
      descripcion: product.descripcion || '',
      CategoryId: product.CategoryId ? String(product.CategoryId) : '',
      ImageUrl: product.ImageUrl || '',
    });
    setEditingId(product.id);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro?')) return;

    try {
      const res = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) fetchProducts();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleCancel = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  if (loading) {
    return <div className="glass empty">Cargando...</div>;
  }

  return (
    <div className="container-x">
      <h1 className="title">Administración de Productos</h1>
      <p className="subtitle">Crea, edita y elimina productos del catálogo</p>

      <div className="admin-grid">
        <div className="glass glass-pad">
          <h2 style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: 18 }}>
            {editingId ? 'Editar Producto' : 'Crear Producto'}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label className="label">Nombre</label>
              <input
                type="text"
                required
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                className="input"
              />
            </div>

            <div className="field">
              <label className="label">Precio</label>
              <input
                type="number"
                step="0.01"
                required
                value={formData.precio}
                onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                className="input"
              />
            </div>

            <div className="field">
              <label className="label">Categoría</label>
              <select
                value={formData.CategoryId}
                onChange={(e) => setFormData({ ...formData, CategoryId: e.target.value })}
                className="input"
              >
                <option value="">Sin categoría</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.nombre}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label className="label">URL de la imagen</label>
              <input
                type="url"
                placeholder="https://..."
                value={formData.ImageUrl}
                onChange={(e) => setFormData({ ...formData, ImageUrl: e.target.value })}
                className="input"
              />
            </div>

            <div className="field">
              <label className="label">Descripción</label>
              <textarea
                rows={3}
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                className="input"
              />
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button type="submit" className="btn" style={{ flex: 1 }}>
                {editingId ? 'Actualizar' : 'Crear'}
              </button>
              {editingId && (
                <button type="button" onClick={handleCancel} className="btn btn-ghost">
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="glass table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th style={{ textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <ProductImage
                      src={getProductImage(product)}
                      alt={product.nombre}
                      className="thumb"
                    />
                  </td>
                  <td>{product.nombre}</td>
                  <td>{product.Category?.nombre ?? '—'}</td>
                  <td>S/ {Number(product.precio).toFixed(2)}</td>
                  <td>
                    <div className="actions">
                      <button onClick={() => handleEdit(product)} className="link-btn">
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="link-btn link-danger"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
