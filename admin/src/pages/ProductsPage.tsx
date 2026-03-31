import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { DataTable } from '../components/ui/DataTable'
import type { Column } from '../components/ui/DataTable';
import { PageHeader } from '../components/layout/PageHeader';

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  stock: number;
  status: 'active' | 'inactive' | 'low_stock';
  sku: string;
}

const mockProducts: Product[] = [
  { id: 1, name: 'Sculptural Oak Chair',  category: 'Furniture', price: '$1,240', stock: 12,  status: 'active',    sku: 'FRN-001' },
  { id: 2, name: 'Artisan Tonal Vase',    category: 'Decor',     price: '$310',   stock: 3,   status: 'low_stock', sku: 'DCR-042' },
  { id: 3, name: 'Linen Throw Blanket',   category: 'Textiles',  price: '$150',   stock: 0,   status: 'inactive',  sku: 'TXT-018' },
  { id: 4, name: 'Marble Side Table',     category: 'Furniture', price: '$890',   stock: 7,   status: 'active',    sku: 'FRN-009' },
  { id: 5, name: 'Ceramic Dinner Set',    category: 'Kitchen',   price: '$420',   stock: 24,  status: 'active',    sku: 'KIT-033' },
  { id: 6, name: 'Solid Walnut Desk',     category: 'Furniture', price: '$2,100', stock: 4,   status: 'low_stock', sku: 'FRN-015' },
];

const statusLabel: Record<Product['status'], string> = {
  active: 'Active', inactive: 'Inactive', low_stock: 'Low Stock',
};
const statusVariant: Record<Product['status'], 'success' | 'neutral' | 'warning'> = {
  active: 'success', inactive: 'neutral', low_stock: 'warning',
};

const columns: Column<Product>[] = [
  {
    key: 'name',
    header: 'Product',
    render: (row) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div
          style={{
            width: '38px',
            height: '38px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--color-surface-container)',
            flexShrink: 0,
          }}
        />
        <div>
          <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{row.name}</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--color-on-surface-variant)' }}>SKU: {row.sku}</div>
        </div>
      </div>
    ),
  },
  { key: 'category', header: 'Category', width: '140px' },
  { key: 'price',    header: 'Price',    width: '120px', render: (row) => <strong>{row.price}</strong> },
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
    render: (row) => <Badge variant={statusVariant[row.status]}>{statusLabel[row.status]}</Badge>,
  },
  {
    key: 'actions',
    header: '',
    width: '140px',
    render: () => (
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Button size="sm" variant="secondary">Edit</Button>
        <Button size="sm" variant="ghost">View</Button>
      </div>
    ),
  },
];

export const ProductsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const filtered = mockProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <PageHeader
        title="Products"
        subtitle={`${mockProducts.length} products in your catalog.`}
        actions={<Button leftIcon={<span>+</span>}>Add Product</Button>}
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
        <DataTable columns={columns} data={filtered} emptyText="No products match your search." />
      </Card>
    </div>
  );
};

