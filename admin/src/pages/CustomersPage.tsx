import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { DataTable } from '../components/ui/DataTable'
import type { Column } from '../components/ui/DataTable';
import { PageHeader } from '../components/layout/PageHeader';

interface Customer {
  id: number;
  name: string;
  email: string;
  orders: number;
  spent: string;
  status: 'active' | 'inactive';
  joined: string;
}

const mockCustomers: Customer[] = [
  { id: 1, name: 'Anya Lambert',  email: 'anya@mail.com',  orders: 12, spent: '$4,320', status: 'active',   joined: 'Jan 2025' },
  { id: 2, name: 'Felix Hartmann',email: 'felix@mail.com', orders: 3,  spent: '$890',   status: 'active',   joined: 'Mar 2025' },
  { id: 3, name: 'Sofia Reyes',   email: 'sofia@mail.com', orders: 7,  spent: '$2,100', status: 'active',   joined: 'Feb 2025' },
  { id: 4, name: 'Liam Nguyen',   email: 'liam@mail.com',  orders: 1,  spent: '$140',   status: 'inactive', joined: 'Apr 2025' },
  { id: 5, name: 'Eva Müller',    email: 'eva@mail.com',   orders: 21, spent: '$8,990', status: 'active',   joined: 'Dec 2024' },
  { id: 6, name: 'James Park',    email: 'james@mail.com', orders: 5,  spent: '$1,475', status: 'active',   joined: 'Mar 2025' },
];

const columns: Column<Customer>[] = [
  {
    key: 'name', header: 'Customer',
    render: (row) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div
          style={{
            width: '36px', height: '36px', borderRadius: '50%',
            background: 'var(--gradient-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontSize: '0.875rem', fontWeight: 700, flexShrink: 0,
          }}
        >
          {row.name[0]}
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{row.name}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{row.email}</div>
        </div>
      </div>
    ),
  },
  { key: 'orders', header: 'Orders',  width: '90px' },
  { key: 'spent',  header: 'Spent',   width: '120px', render: (row) => <strong style={{ color: 'var(--color-tertiary)' }}>{row.spent}</strong> },
  { key: 'joined', header: 'Member Since', width: '140px', render: (row) => <span style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.8rem' }}>{row.joined}</span> },
  { key: 'status', header: 'Status', width: '110px', render: (row) => <Badge variant={row.status === 'active' ? 'success' : 'neutral'}>{row.status}</Badge> },
  { key: 'actions', header: '', width: '110px', render: () => <Button size="sm" variant="ghost">View</Button> },
];

export const CustomersPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const filtered = mockCustomers.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.includes(search),
  );

  return (
    <div>
      <PageHeader
        title="Customers"
        subtitle={`${mockCustomers.length} registered customers.`}
        actions={<Button variant="secondary" size="sm">Export</Button>}
      />
      <Card>
        <div style={{ marginBottom: '1.5rem' }}>
          <input
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '320px', padding: '0.625rem 1rem',
              borderRadius: 'var(--radius-xl)',
              background: 'var(--color-surface-container-low)',
              border: '1px solid transparent',
              outline: 'none',
              fontFamily: 'var(--font-body)', fontSize: '0.875rem',
              color: 'var(--color-on-surface)',
            }}
          />
        </div>
        <DataTable columns={columns} data={filtered} emptyText="No customers found." />
      </Card>
    </div>
  );
};

