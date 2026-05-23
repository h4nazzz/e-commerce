import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProductsPage      from './pages/productPage';
import ProductDetailPage from './pages/productDetailPage';
import LoginPage         from './pages/LoginPages';
import RegisterPage      from './pages/RegisterPage';
import ProtectedRoute    from './components/protectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/shop" element={
          <ProtectedRoute>
            <ProductsPage />
          </ProtectedRoute>
        } />
        <Route path="/products/:id" element={
          <ProtectedRoute>
            <ProductDetailPage />
          </ProtectedRoute>
        } />
        <Route path="/orders" element={
          <ProtectedRoute>
            <div className="orders-page">
              <div className="orders-panel">
                <h2>My Orders</h2>
                <p>Coming in Phase 4 — stay tuned for exclusive drops.</p>
              </div>
            </div>
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
