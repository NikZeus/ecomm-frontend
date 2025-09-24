import React, { useState, useEffect } from 'react';
import { getOrders, updateOrderStatus } from '../../api/orderService';
import './AdminPages.css';

const AdminOrderManagementPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await getOrders();
                setOrders(data);
            } catch (error) {
                console.error("Failed to fetch orders:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const handleStatusChange = async (orderId, newStatus) => {
        // In a real app, you'd update the state based on a successful API response
        await updateOrderStatus(orderId, newStatus);
        alert(`Order ${orderId} status changed to ${newStatus}`);
    };

    if (loading) return <p>Loading orders...</p>;

    return (
        <div className="admin-page">
            <h1>Order Management</h1>
            {/* Simple notification placeholder */}
            <div className="admin-notification">You have {orders.filter(o => o.status === 'Processing').length} new orders to process.</div>
            
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>User ID</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(order => (
                        <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.userId}</td>
                            <td>{new Date(order.date).toLocaleDateString()}</td>
                            <td>${order.total.toFixed(2)}</td>
                            <td>{order.status}</td>
                            <td>
                                <select onChange={(e) => handleStatusChange(order.id, e.target.value)} defaultValue={order.status}>
                                    <option value="Processing">Processing</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Delivered">Delivered</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminOrderManagementPage;