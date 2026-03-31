import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { DataTable } from '../components/ui/DataTable'
import type { Column } from '../components/ui/DataTable';
import { PageHeader } from '../components/layout/PageHeader';

interface Coupon {
  id: number;
  code: string;
  type: 'percentage' | 'fixed';
  value: string;
  usedCount: number;
  maxUses: number;
  status: 'active' | 'expired';
  expiry: string;
}

const mockCoupons: Coupon[] = [
  { id: 1, code: 'WELCOME20',  type: 'percentage', value: '20%', usedCount: 142, maxUses: 500,  status: 'active',  expiry: '30 Jun 2026' },
  { id: 2, code: 'FLAT50',     type: 'fixed',       value: '$50', usedCount: 88,  maxUses: 200,  status: 'active',  expiry: '15 Apr 2026' },
  { id: 3, code: 'SPRING10',   type: 'percentage', value: '10%', usedCount: 200, maxUses: 200,  status: 'expired', expiry: '20 Mar 2026' },
  { id: 4, code: 'VIP30',      type: 'percentage', value: '30%', usedCount: 12,  maxUses: 50,   status: 'active',  expiry: '31 Dec 2026' },
];

const columns: Column<Coupon>[] = [
  { key: 'code',  header: 'Code', render: (row) => <code style={{ background: 'var(--color-surface-container)', padding: '0.1rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.875rem', fontWeight: 700, letterSpacing: '0.05em' }}>{row.code}</code> },
  { key: 'type',  header: 'Type', width: '120px', render: (row) => <Badge variant={row.type === 'percentage' ? 'info' : 'neutral'} withDot={false}>{row.type}</Badge> },
  { key: 'value', header: 'Discount', width: '110px', render: (row) => <strong style={{ color: 'var(--color-primary)' }}>{row.value}</strong> },
  {
    key: 'usedCount', header: 'Usage', width: '140px',
    render: (row) => (
      <div>
        <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>{row.usedCount} / {row.maxUses}</div>
        <div style={{ marginTop: '0.25rem', height: '4px', borderRadius: 'var(--radius-full)', background: 'var(--color-surface-container)' }}>
          <div style={{ height: '100%', borderRadius: 'var(--radius-full)', background: 'var(--gradient-primary)', width: `${(row.usedCount / row.maxUses) * 100}%` }} />
        </div>
      </div>
    ),
  },
  { key: 'expiry', header: 'Expires', width: '140px', render: (row) => <span style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.8rem' }}>{row.expiry}</span> },
  { key: 'status', header: 'Status', width: '110px', render: (row) => <Badge variant={row.status === 'active' ? 'success' : 'neutral'}>{row.status}</Badge> },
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

export const CouponsPage: React.FC = () => (
  <div>
    <PageHeader
      title="Coupons"
      subtitle="Create and manage discount codes for your storefront."
      actions={<Button leftIcon={<span>+</span>}>Create Coupon</Button>}
    />
    <Card>
      <DataTable columns={columns} data={mockCoupons} />
    </Card>
  </div>
);

