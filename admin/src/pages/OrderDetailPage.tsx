import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ordersApi, type Order, type OrderStatusHistory } from '../api/orders';
import { PageHeader } from '../components/layout/PageHeader';

const STATUS_VARIANTS: Record<string, 'neutral' | 'warning' | 'info' | 'success' | 'danger'> = {
  PENDING: 'neutral',
  CONFIRMED: 'info',
  PROCESSING: 'warning',
  SHIPPED: 'info',
  DELIVERED: 'success',
  CANCELLED: 'danger',
  REFUNDED: 'danger',
};

const STATUS_LABELS: Record<string, string> = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  PROCESSING: 'Processing',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
  REFUNDED: 'Refunded',
};

const NEXT_STATUSES: Partial<Record<string, string[]>> = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['PROCESSING', 'CANCELLED'],
  PROCESSING: ['SHIPPED', 'CANCELLED'],
  SHIPPED: ['DELIVERED'],
};

export const OrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const data = await ordersApi.getOrderDetail(id);
        setOrder(data);
      } catch (err) {
        console.error('Failed to fetch order', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  const handleStatusUpdate = async (newStatus: string) => {
    if (!order || updating) return;
    try {
      setUpdating(true);
      const updated = await ordersApi.updateOrderStatus(order.id, { status: newStatus });
      setOrder((prev) => prev ? { ...prev, ...updated, status: updated.status as Order['status'] } : prev);
      setShowStatusMenu(false);
    } catch (err) {
      console.error('Failed to update status', err);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--color-on-surface-variant)' }}>
        Loading order details...
      </div>
    );
  }

  if (!order) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center' }}>
        <p>Order not found.</p>
        <Button variant="secondary" onClick={() => navigate('/orders')}>Back to Orders</Button>
      </div>
    );
  }

  const customerName = `${order.user.firstName} ${order.user.lastName}`.trim() || order.user.email;
  const nextStatuses = NEXT_STATUSES[order.status] || [];
  const createdDate = new Date(order.createdAt).toLocaleDateString('en-US', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  return (
    <div>
      <PageHeader
        title={`Order #${order.id.slice(-8).toUpperCase()}`}
        subtitle={`Placed on ${createdDate}`}
        actions={
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Badge variant={STATUS_VARIANTS[order.status]}>
              {STATUS_LABELS[order.status]}
            </Badge>
            <Button variant="secondary" size="sm" onClick={() => navigate('/orders')}>
              Back
            </Button>
          </div>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '1.5rem' }}>
        {/* Left column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Order Items */}
          <Card>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-outline-variant)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, margin: 0 }}>
                Order Items
              </h3>
            </div>
            <div style={{ padding: '0' }}>
              {order.items.map((item, idx) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1.25rem 1.5rem',
                    borderBottom: idx < order.items.length - 1 ? '1px solid var(--color-outline-variant)' : 'none',
                  }}
                >
                  <img
                    src={item.product.images?.[0]?.url || '/products/placeholder.png'}
                    alt={item.product.name}
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: 'var(--radius-lg)',
                      objectFit: 'cover',
                      background: 'var(--color-surface-container)',
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                      {item.product.name}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>
                      {item.variant?.attributes
                        ? Object.entries(item.variant.attributes).map(([k, v]) => `${k}: ${v}`).join(', ')
                        : `SKU: ${item.variant?.sku || 'N/A'}`
                      }
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>
                      Qty: {item.quantity}
                    </div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                    ${Number(item.subtotal).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Status History */}
          <Card>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-outline-variant)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, margin: 0 }}>
                Status History
              </h3>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {(order.statusHistory || []).map((entry: OrderStatusHistory, idx: number) => (
                  <div key={entry.id} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: idx === 0 ? 'var(--color-primary-container)' : 'var(--color-surface-container)',
                        border: `2px solid ${idx === 0 ? 'var(--color-primary)' : 'var(--color-outline-variant)'}`,
                        marginTop: '5px',
                        flexShrink: 0,
                      }}
                    />
                    {idx < (order.statusHistory?.length || 0) - 1 && (
                      <div style={{
                        position: 'absolute',
                        left: '24px',
                        top: '20px',
                        width: '1px',
                        height: 'calc(100% + 1rem)',
                        background: 'var(--color-outline-variant)',
                      }} />
                    )}
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Badge variant={STATUS_VARIANTS[entry.status] || 'neutral'} size="sm">
                          {STATUS_LABELS[entry.status] || entry.status}
                        </Badge>
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>
                          {new Date(entry.createdAt).toLocaleString('en-US', {
                            day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
                          })}
                        </span>
                      </div>
                      {entry.note && (
                        <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: 'var(--color-on-surface-variant)' }}>
                          {entry.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Customer */}
          <Card>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-outline-variant)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, margin: 0 }}>
                Customer
              </h3>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <div
                  style={{
                    width: '40px', height: '40px', borderRadius: '50%',
                    background: 'var(--gradient-primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontWeight: 700, fontSize: '1rem', flexShrink: 0,
                  }}
                >
                  {customerName[0]?.toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{customerName}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{order.user.email}</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-on-surface-variant)' }}>
                  <strong style={{ color: 'var(--color-on-surface)' }}>Phone:</strong> {order.address.phone}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-on-surface-variant)' }}>
                  <strong style={{ color: 'var(--color-on-surface)' }}>Shipping:</strong>{' '}
                  {order.address.street}, {order.address.ward}, {order.address.district}, {order.address.province}
                </div>
              </div>
            </div>
          </Card>

          {/* Order Summary */}
          <Card>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-outline-variant)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, margin: 0 }}>
                Summary
              </h3>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--color-on-surface-variant)' }}>Subtotal</span>
                  <span>${Number(order.subtotal).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                {Number(order.discountAmount) > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--color-tertiary)' }}>Discount{order.coupon ? ` (${order.coupon.code})` : ''}</span>
                    <span style={{ color: 'var(--color-tertiary)' }}>
                      -${Number(order.discountAmount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--color-on-surface-variant)' }}>Shipping</span>
                  <span>${Number(order.shippingFee).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
                <div style={{ borderTop: '1px solid var(--color-outline-variant)', margin: '0.25rem 0', paddingTop: '0.75rem' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1rem' }}>
                  <span>Total</span>
                  <span style={{ color: 'var(--color-primary)' }}>
                    ${Number(order.total).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* Payment */}
          {order.payment && (
            <Card>
              <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-outline-variant)' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, margin: 0 }}>
                  Payment
                </h3>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.875rem' }}>{order.payment.method}</span>
                  <Badge
                    variant={order.payment.status === 'SUCCESS' ? 'success' : order.payment.status === 'FAILED' ? 'danger' : 'neutral'}
                    size="sm"
                  >
                    {order.payment.status}
                  </Badge>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-on-surface-variant)' }}>
                  Amount: ${Number(order.payment.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
              </div>
            </Card>
          )}

          {/* Actions */}
          {nextStatuses.length > 0 && (
            <Card>
              <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-outline-variant)' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, margin: 0 }}>
                  Actions
                </h3>
              </div>
              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ position: 'relative' }}>
                  <Button
                    fullWidth
                    variant="primary"
                    loading={updating}
                    onClick={() => setShowStatusMenu(!showStatusMenu)}
                  >
                    Update Status
                  </Button>
                  {showStatusMenu && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        marginTop: '0.5rem',
                        background: 'var(--color-surface-container-lowest)',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-ambient)',
                        zIndex: 10,
                        overflow: 'hidden',
                      }}
                    >
                      {nextStatuses.map((status) => (
                        <button
                          key={status}
                          onClick={() => handleStatusUpdate(status)}
                          style={{
                            width: '100%',
                            padding: '0.75rem 1rem',
                            border: 'none',
                            background: 'transparent',
                            textAlign: 'left',
                            cursor: 'pointer',
                            fontSize: '0.875rem',
                            fontFamily: 'var(--font-body)',
                            color: 'var(--color-on-surface)',
                            borderBottom: '1px solid var(--color-outline-variant)',
                          }}
                          onMouseOver={(e) => (e.currentTarget.style.background = 'var(--color-surface-container-low)')}
                          onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
                        >
                          {STATUS_LABELS[status] || status}
                        </button>
                      ))}
                      <button
                        onClick={() => { handleStatusUpdate('CANCELLED'); setShowStatusMenu(false); }}
                        style={{
                          width: '100%',
                          padding: '0.75rem 1rem',
                          border: 'none',
                          background: 'transparent',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontSize: '0.875rem',
                          fontFamily: 'var(--font-body)',
                          color: '#93000a',
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.background = 'var(--color-surface-container-low)')}
                        onMouseOut={(e) => (e.currentTarget.style.background = 'transparent')}
                      >
                        Cancel Order
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
