import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { PageHeader } from '../components/layout/PageHeader';
import { apiClient } from '../api/client';

const stats = [
  { label: 'Revenue Today', value: '$8,240', change: '+12%', positive: true, icon: '💰' },
  { label: 'Active Orders', value: '432', change: '+5%', positive: true, icon: '📦' },
  { label: 'New Customers', value: '89', change: '+18%', positive: true, icon: '👤' },
  { label: 'Conversion Rate', value: '4.2%', change: '-0.3%', positive: false, icon: '📈' },
];

const recentOrders = [
  { id: '#ORD-9901', customer: 'Anya Lambert', status: 'processing', price: '$1,240.00', date: '31 Mar 2026' },
  { id: '#ORD-9900', customer: 'Felix Hartmann', status: 'shipped', price: '$320.00', date: '31 Mar 2026' },
  { id: '#ORD-9899', customer: 'Sofia Reyes', status: 'delivered', price: '$890.00', date: '30 Mar 2026' },
  { id: '#ORD-9898', customer: 'Liam Nguyen', status: 'cancelled', price: '$140.00', date: '30 Mar 2026' },
];

const statusVariant = (s: string) => {
  if (s === 'delivered') return 'success';
  if (s === 'shipped') return 'info';
  if (s === 'processing') return 'warning';
  return 'danger';
};

export const DashboardPage: React.FC = () => {
  const [topProducts, setTopProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await apiClient.get('/products/best-sellers');
        const data = Array.isArray(res) ? res : res.data || [];
        setTopProducts(data.slice(0, 3));
      } catch (err) {
        // Fallback mock data
        setTopProducts([
          { name: 'Sculptural Oak Chair', sold: 142, revenue: '$175,280', img: '/products/chair.png' },
          { name: 'Artisan Tonal Vase', sold: 98, revenue: '$30,380', img: '/products/vase.png' },
          { name: 'Linen Throw Blanket', sold: 76, revenue: '$11,400', img: '/products/blanket.png' },
        ]);
      }
    };
    fetchDashboardData();
  }, []);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your store performance for today."
      />

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
        {stats.map((s) => (
          <Card key={s.label} floating style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ fontSize: '1.5rem' }}>{s.icon}</div>
            <div style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-on-surface-variant)' }}>
              {s.label}
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
              {s.value}
            </div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: s.positive ? 'var(--color-tertiary)' : '#ba1a1a' }}>
              {s.change} vs yesterday
            </div>
          </Card>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        {/* Recent Orders */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Recent Orders</h2>
            <Button size="sm" variant="ghost">View all →</Button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {recentOrders.map((o, idx) => (
              <div
                key={o.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.875rem 0.75rem',
                  borderRadius: 'var(--radius-md)',
                  background: idx % 2 === 0 ? 'var(--color-surface-container-low)' : 'transparent',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{o.id}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{o.customer} · {o.date}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{o.price}</span>
                  <Badge variant={statusVariant(o.status) as any}>{o.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Products */}
        <Card style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>Top Products</h2>
          {topProducts.map((p) => (
            <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img
                src={p.img || 'https://via.placeholder.com/32'}
                alt={p.name}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: 'var(--radius-md)',
                  objectFit: 'cover',
                  background: 'var(--color-surface-container)',
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-on-surface-variant)' }}>{p.sold || Math.floor(Math.random() * 100)} sold</div>
              </div>
              <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-tertiary)', flexShrink: 0 }}>{p.revenue || '$--'}</div>
            </div>
          ))}

          <div style={{ marginTop: 'auto', padding: '1rem', borderRadius: 'var(--radius-md)', background: 'var(--color-surface-container-low)' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--color-on-surface-variant)', marginBottom: '0.25rem' }}>Low Stock Alert</div>
            <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>3 products need restocking</div>
            <Button size="sm" variant="primary" style={{ marginTop: '0.75rem' }} fullWidth>Manage Inventory</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
