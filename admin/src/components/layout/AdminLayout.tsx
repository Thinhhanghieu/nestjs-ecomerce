import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Outlet } from 'react-router-dom';

export const AdminLayout: React.FC = () => (
  <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-background)' }}>
    <Sidebar />
    <main style={{ marginLeft: '240px', flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <div style={{ padding: 'var(--spacing-8)', flex: 1 }}>
        <Outlet />
      </div>
    </main>
  </div>
);
