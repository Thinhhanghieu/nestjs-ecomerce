import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { PageHeader } from '../components/layout/PageHeader';

export const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: '⚙️' },
    { id: 'payments', label: 'Payments', icon: '💳' },
    { id: 'shipping', label: 'Shipping & Delivery', icon: '🚚' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'api', label: 'API & Integration', icon: '🔌' },
  ];

  return (
    <div>
      <PageHeader
        title="Store Settings"
        subtitle="Manage your store profile, localization and branding."
        actions={<Button variant="primary">Save Changes</Button>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '2rem' }}>
        {/* Settings Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.875rem 1rem',
                borderRadius: 'var(--radius-lg)',
                border: 'none',
                background: activeTab === tab.id ? 'var(--color-primary-container)' : 'transparent',
                color: activeTab === tab.id ? 'var(--color-on-primary-container)' : 'var(--color-on-surface-variant)',
                textAlign: 'left',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.875rem',
                transition: 'all 0.2s ease',
              }}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {activeTab === 'general' && (
            <>
              <Card>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>Store Profile</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <Input label="Store Name" defaultValue="The Digital Boutique" />
                  <Input label="Support Email" defaultValue="support@digitalboutique.com" />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-on-surface-variant)' }}>Store Description</label>
                    <textarea
                      style={{
                        padding: '1rem',
                        borderRadius: 'var(--radius-lg)',
                        background: 'var(--color-surface-container-low)',
                        border: '1px solid transparent',
                        minHeight: '100px',
                        fontFamily: 'inherit',
                        fontSize: '0.875rem',
                        outline: 'none',
                        resize: 'vertical',
                        color: 'var(--color-on-surface)',
                      }}
                      defaultValue="A luxury curated experience for digital artisans."
                    />
                  </div>
                </div>
              </Card>

              <Card>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>Localization</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <Input label="Currency" defaultValue="USD - US Dollar" />
                  <Input label="Timezone" defaultValue="UTC+7 Bangkok, Hanoi" />
                </div>
              </Card>

              <Card>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>Branding Attributes</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-on-surface-variant)', marginBottom: '0.5rem' }}>Store Logo</div>
                    <div style={{ 
                      width: '80px', 
                      height: '80px', 
                      borderRadius: 'var(--radius-xl)', 
                      background: 'var(--color-surface-container-high)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem',
                      cursor: 'pointer'
                    }}>
                      🖼️
                    </div>
                  </div>
                  <div style={{ flex: 2 }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-on-surface-variant)', marginBottom: '0.5rem' }}>Theme Accent Color</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#F87666', border: '2px solid white', boxShadow: '0 0 0 1px #dec0bb' }} />
                      <Input label="Hex" defaultValue="#F87666" style={{ width: '120px' }} />
                    </div>
                  </div>
                </div>
              </Card>
            </>
          )}

          {activeTab !== 'general' && (
            <Card style={{ padding: '4rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🏗️</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Under Construction</h3>
              <p style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>The {activeTab} settings are being prepared for Phase 3 integration.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
