import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { DataTable } from '../components/ui/DataTable';
import type { Column } from '../components/ui/DataTable';
import { PageHeader } from '../components/layout/PageHeader';

interface Category {
  id: number;
  name: string;
  slug: string;
  parentName: string;
  productCount: number;
}

const mockCategories: Category[] = [
  { id: 1, name: 'Furniture',    slug: 'furniture',      parentName: '—',         productCount: 48 },
  { id: 2, name: 'Decor',        slug: 'decor',          parentName: '—',         productCount: 34 },
  { id: 3, name: 'Chairs',       slug: 'chairs',         parentName: 'Furniture', productCount: 18 },
  { id: 4, name: 'Tables',       slug: 'tables',         parentName: 'Furniture', productCount: 12 },
  { id: 5, name: 'Wall Art',     slug: 'wall-art',       parentName: 'Decor',     productCount: 21 },
  { id: 6, name: 'Kitchen',      slug: 'kitchen',        parentName: '—',         productCount: 29 },
  { id: 7, name: 'Textiles',     slug: 'textiles',       parentName: '—',         productCount: 17 },
];

const columns: Column<Category>[] = [
  { key: 'name',         header: 'Name',     render: (row) => <strong>{row.name}</strong> },
  { key: 'slug',         header: 'Slug',     render: (row) => <code style={{ background: 'var(--color-surface-container)', padding: '0.1rem 0.4rem', borderRadius: '0.25rem', fontSize: '0.8rem' }}>{row.slug}</code> },
  { key: 'parentName',   header: 'Parent',   width: '160px', render: (row) => <span style={{ color: row.parentName === '—' ? 'var(--color-on-surface-variant)' : 'inherit' }}>{row.parentName}</span> },
  { key: 'productCount', header: 'Products', width: '100px' },
  {
    key: 'actions', header: '', width: '120px',
    render: () => (
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Button size="sm" variant="secondary">Edit</Button>
        <Button size="sm" variant="danger">Delete</Button>
      </div>
    ),
  },
];

export const CategoriesPage: React.FC = () => (
  <div>
    <PageHeader
      title="Categories"
      subtitle="Define your product taxonomy. Supports parent-child tree via the NestJS /categories/tree endpoint."
      actions={<Button leftIcon={<span>+</span>}>Add Category</Button>}
    />
    <Card>
      <DataTable columns={columns} data={mockCategories} />
    </Card>
  </div>
);


