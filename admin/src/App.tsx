import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from './components/layout/AdminLayout';
import { DashboardPage }  from './pages/DashboardPage';
import { ProductsPage }   from './pages/ProductsPage';
import { OrdersPage }     from './pages/OrdersPage';
import { CustomersPage }  from './pages/CustomersPage';
import { VendorsPage }    from './pages/VendorsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CouponsPage }    from './pages/CouponsPage';
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="products"   element={<ProductsPage />} />
          <Route path="orders"     element={<OrdersPage />} />
          <Route path="customers"  element={<CustomersPage />} />
          <Route path="vendors"    element={<VendorsPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="coupons"    element={<CouponsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
