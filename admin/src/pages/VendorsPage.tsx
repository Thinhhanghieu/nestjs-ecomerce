import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { DataTable } from '../components/ui/DataTable'
import type { Column } from '../components/ui/DataTable';
import { PageHeader } from '../components/layout/PageHeader';

interface Vendor {
  id: number;
  name: string;
  contact: string;
  products: number;
  revenue: string;
  status: 'verified' | 'pending' | 'suspended';
}

const mockVendors: Vendor[] = [
  { id: 1, name: 'Atelier Nord',     contact: 'nord@atelier.com',   products: 24, revenue: '$42,000', status: 'verified'  },
  { id: 2, name: 'Studio Maé',       contact: 'hello@studiomae.fr', products: 11, revenue: '$18,500', status: 'verified'  },
  { id: 3, name: 'Crafthaus GmbH',   contact: 'ops@crafthaus.de',   products: 6,  revenue: '$9,300',  status: 'pending'   },
  { id: 4, name: 'Lumière Goods',    contact: 'hi@lumiere.io',      products: 0,  revenue: '$0',      status: 'suspended' },
  { id: 5, name: 'Wabi House',       contact: 'wabi@wabi.jp',       products: 31, revenue: '$61,200', status: 'verified'  },
];

const statusVariant: Record<Vendor['status'], 'success' | 'warning' | 'danger'> = {
  verified: 'success', pending: 'warning', suspended: 'danger',
};

const columns: Column<Vendor>[] = [
  { key: 'name',     header: 'Vendor', render: (row) => <strong>{row.name}</strong> },
  { key: 'contact',  header: 'Contact', render: (row) => <span style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.8rem' }}>{row.contact}</span> },
  { key: 'products', header: 'Products', width: '100px' },
  { key: 'revenue',  header: 'Revenue', width: '130px', render: (row) => <strong style={{ color: 'var(--color-tertiary)' }}>{row.revenue}</strong> },
  { key: 'status',   header: 'Status',  width: '130px', render: (row) => <Badge variant={statusVariant[row.status]}>{row.status}</Badge> },
  {
    key: 'actions', header: '', width: '180px',
    render: (row) => (
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        {row.status === 'pending' && <Button size="sm" variant="primary">Verify</Button>}
        <Button size="sm" variant="ghost">Details</Button>
      </div>
    ),
  },
];

export const VendorsPage: React.FC = () => (
  <div>
    <PageHeader
      title="Vendors"
      subtitle="Manage marketplace vendors and their verification status."
      actions={<Button leftIcon={<span>+</span>}>Invite Vendor</Button>}
    />
    <Card>
      <DataTable columns={columns} data={mockVendors} />
    </Card>
  </div>
);

