import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { DataTable } from '../components/ui/DataTable'
import type { Column } from '../components/ui/DataTable';
import { PageHeader } from '../components/layout/PageHeader';

interface Order {
  id: string;
  customer: string;
  email: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: string;
  items: number;
  date: string;
}

const mockOrders: Order[] = [
  { id: '#ORD-9901', customer: 'Anya Lambert',   email: 'anya@mail.com',  status: 'processing', total: '$1,240', items: 2, date: '31 Mar 2026' },
  { id: '#ORD-9900', customer: 'Felix Hartmann',  email: 'felix@mail.com', status: 'shipped',    total: '$320',   items: 1, date: '31 Mar 2026' },
  { id: '#ORD-9899', customer: 'Sofia Reyes',     email: 'sofia@mail.com', status: 'delivered',  total: '$890',   items: 3, date: '30 Mar 2026' },
  { id: '#ORD-9898', customer: 'Liam Nguyen',     email: 'liam@mail.com',  status: 'cancelled',  total: '$140',   items: 1, date: '30 Mar 2026' },
  { id: '#ORD-9897', customer: 'Eva Müller',      email: 'eva@mail.com',   status: 'pending',    total: '$2,100', items: 4, date: '29 Mar 2026' },
  { id: '#ORD-9896', customer: 'James Park',      email: 'james@mail.com', status: 'delivered',  total: '$475',   items: 2, date: '29 Mar 2026' },
];

const statusVariant: Record<Order['status'], 'warning' | 'info' | 'success' | 'danger' | 'neutral'> = {
  pending: 'neutral', processing: 'warning', shipped: 'info', delivered: 'success', cancelled: 'danger',
};

const FILTERS: Array<{ label: string; status: Order['status'] | 'all' }> = [
  { label: 'All',        status: 'all' },
  { label: 'Pending',    status: 'pending' },
  { label: 'Processing', status: 'processing' },
  { label: 'Shipped',    status: 'shipped' },
  { label: 'Delivered',  status: 'delivered' },
  { label: 'Cancelled',  status: 'cancelled' },
];

const columns: Column<Order>[] = [
  { key: 'id',       header: 'Order ID',   width: '130px', render: (row) => <strong>{row.id}</strong> },
  {
    key: 'customer', header: 'Customer',
    render: (row) => (
      <div>
        <div style={{ fontWeight: 600 }}>{row.customer}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{row.email}</div>
      </div>
    ),
  },
  { key: 'items',  header: 'Items',  width: '80px' },
  { key: 'total',  header: 'Total',  width: '110px', render: (row) => <strong>{row.total}</strong> },
  { key: 'date',   header: 'Date',   width: '130px', render: (row) => <span style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.8rem' }}>{row.date}</span> },
  {
    key: 'status', header: 'Status', width: '140px',
    render: (row) => <Badge variant={statusVariant[row.status]}>{row.status}</Badge>,
  },
  {
    key: 'actions', header: '', width: '100px',
    render: (row) => <Button size="sm" variant="ghost" onClick={() => navigate(`/orders/${row.id}`)}>Details</Button>,
  },
];

export const OrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const filtered = activeFilter === 'all' ? mockOrders : mockOrders.filter((o) => o.status === activeFilter);

  return (
    <div>
      <PageHeader
        title="Orders"
        subtitle="Manage and track all customer orders."
        actions={<Button variant="secondary" size="sm">Export CSV</Button>}
      />

      {/* Status filters */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {FILTERS.map((f) => (
          <button
            key={f.status}
            onClick={() => setActiveFilter(f.status)}
            style={{
              padding: '0.4rem 1rem',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              cursor: 'pointer',
              background: activeFilter === f.status ? 'var(--color-primary-container)' : 'var(--color-surface-container)',
              color: activeFilter === f.status ? 'var(--color-on-primary)' : 'var(--color-on-surface-variant)',
              fontSize: '0.8rem',
              fontWeight: 600,
              fontFamily: 'var(--font-body)',
              transition: 'var(--transition-buttery)',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <Card>
        <DataTable columns={columns} data={filtered} />
      </Card>
    </div>
  );
};

