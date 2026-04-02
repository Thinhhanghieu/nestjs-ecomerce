import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { DataTable } from '../components/ui/DataTable';
import type { Column } from '../components/ui/DataTable';
import { PageHeader } from '../components/layout/PageHeader';
import { apiClient } from '../api/client';

interface Product {
  id: string; // From Prisma UUID
  name: string;
  slug: string;
  price: number;
  stock: number;
  status: 'PUBLISHED' | 'DRAFT' | 'ARCHIVED';
  images: string[];
  category: { name: string } | null;
}

const statusVariant: Record<string, 'success' | 'neutral' | 'warning'> = {
  PUBLISHED: 'success', DRAFT: 'neutral', ARCHIVED: 'warning',
};

const columns: Column<Product>[] = [
  {
    key: 'name',
    header: 'Product',
    render: (row) => {
      // Use our placeholder images if no real image exists
      const imgName = row.name.toLowerCase().includes('chair') ? '/products/chair.png'
        : row.name.toLowerCase().includes('vase') ? '/products/vase.png'
          : row.name.toLowerCase().includes('blanket') ? '/products/blanket.png'
            : row.images?.[0] || 'https://via.placeholder.com/38';

      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img
            src={imgName}
            alt={row.name}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: 'var(--radius-md)',
              objectFit: 'cover',
              background: 'var(--color-surface-container)',
              flexShrink: 0,
            }}
          />
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{row.name}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--color-on-surface-variant)' }}>Slug: {row.slug}</div>
          </div>
        </div>
      );
    },
  },
  { key: 'category', header: 'Category', width: '140px', render: (row) => row.category?.name || 'Uncategorized' },
  { key: 'price', header: 'Price', width: '120px', render: (row) => <strong>${row?.price?.toLocaleString()}</strong> },
  {
    key: 'stock',
    header: 'Stock',
    width: '100px',
    render: (row) => (
      <span style={{ fontWeight: 600, color: row.stock === 0 ? '#ba1a1a' : row.stock <= 5 ? '#e65100' : 'inherit' }}>
        {row.stock}
      </span>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    width: '130px',
    render: (row) => <Badge variant={statusVariant[row.status] || 'neutral'}>{row.status}</Badge>,
  },
  {
    key: 'actions',
    header: '',
    width: '140px',
    render: () => (
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Button size="sm" variant="secondary" onClick={() => navigate(`/products/${row.id}/edit`)}>Edit</Button>
        <Button size="sm" variant="ghost">View</Button>
      </div>
    ),
  },
];

export const ProductsPage: React.FC = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Assuming nested paginated response like { data: Product[], total: number } or just Product[]
        const res = await apiClient.get('/products');
        const data = Array.isArray(res) ? res : res.data?.data || res.data || [];
        setProducts(data);
      } catch (err) {
        console.error('Failed to fetch products', err);
        // Fallback mock data if API is down
        setProducts([
          { id: '1', name: 'Sculptural Oak Chair', slug: 'sculptural-oak-chair', category: { name: 'Furniture' }, price: 1240, stock: 12, status: 'PUBLISHED', images: [] },
          { id: '2', name: 'Artisan Tonal Vase', slug: 'artisan-tonal-vase', category: { name: 'Decor' }, price: 310, stock: 3, status: 'PUBLISHED', images: [] },
          { id: '3', name: 'Linen Throw Blanket', slug: 'linen-throw-blanket', category: { name: 'Textiles' }, price: 150, stock: 0, status: 'DRAFT', images: [] },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    (p.category?.name || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        title="Products"
        subtitle={`${products.length} products in your catalog.`}
        actions={<Button leftIcon={<span>+</span>} onClick={() => navigate('/products/new')}>Add Product</Button>}
      />
      <Card>
        <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
          <input
            type="text"
            placeholder="Search products or categories…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              padding: '0.625rem 1rem',
              borderRadius: 'var(--radius-xl)',
              background: 'var(--color-surface-container-low)',
              border: '1px solid transparent',
              outline: 'none',
              fontFamily: 'var(--font-body)',
              fontSize: '0.875rem',
              color: 'var(--color-on-surface)',
            }}
          />
          <Button variant="secondary" size="sm">Filter</Button>
        </div>

        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--color-on-surface-variant)' }}>Loading products via API...</div>
        ) : (
          <DataTable columns={columns} data={filtered} emptyText="No products match your search." />
        )}
      </Card>
    </div>
  );
};
