import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import { useAuth } from './hooks/useAuth';

import Layout from './components/common/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LoginPage from './pages/LoginPage';
// Customer Pages
import ProductListPage from './pages/customer/ProductListPage';
import OrderHistoryPage from './pages/customer/OrderHistoryPage';
import ProfilePage from './pages/customer/ProfilePage';
import CartPage from './pages/customer/CartPage';
import CheckoutPage from './pages/customer/CheckoutPage';
// Admin Pages
import ProductInventoryPage from './pages/admin/ProductInventoryPage';
import AdminOrderManagementPage from './pages/admin/AdminOrderManagementPage';
import UserManagementPage from './pages/admin/UserManagementPage';

const App = () => {
    const { user, handleLogin, handleLogout } = useAuth();

    return (
        <Layout user={user} onLogout={handleLogout}>
            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />

                {/* Customer Routes */}
                <Route 
                    path="/" 
                    element={
                        <ProtectedRoute user={user} requiredRole="customer">
                            <ProductListPage />
                        </ProtectedRoute>
                    } 
                />
                <Route 
                    path="/orders" 
                    element={
                        <ProtectedRoute user={user} requiredRole="customer">
                            <OrderHistoryPage user={user} />
                        </ProtectedRoute>
                    } 
                />
                <Route 
                    path="/profile" 
                    element={
                        <ProtectedRoute user={user} requiredRole="customer">
                            <ProfilePage user={user} />
                        </ProtectedRoute>
                    } 
                />
                <Route 
                    path="/cart" 
                    element={
                        <ProtectedRoute user={user} requiredRole="customer">
                            <CartPage />
                        </ProtectedRoute>
                    } 
                />

                <Route 
                    path="/checkout" 
                    element={
                        <ProtectedRoute user={user} requiredRole="customer">
                            <CheckoutPage />
                        </ProtectedRoute>
                    } 
                />

                {/* Admin Routes */}
                <Route path="/admin/inventory" element={<ProtectedRoute user={user} requiredRole="admin"><ProductInventoryPage /></ProtectedRoute>} />
                <Route path="/admin/orders" element={<ProtectedRoute user={user} requiredRole="admin"><AdminOrderManagementPage /></ProtectedRoute>} />
                <Route path="/admin/users" element={<ProtectedRoute user={user} requiredRole="admin"><UserManagementPage /></ProtectedRoute>} />

                {/* Fallback Route */}
                <Route path="*" element={<Navigate to={user ? (user.role === 'admin' ? '/admin/inventory' : '/') : '/login'} />} />
            </Routes>
        </Layout>
    );
};

export default App;
