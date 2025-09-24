import React, { useState, useEffect } from 'react';
import { getOrdersByUserId } from '../../api/orderService';
import OrderCard from '../../components/common/OrderCard';
import './OrderHistoryPage.css';

const OrderHistoryPage = ({ user }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            const fetchOrders = async () => {
                try {
                    const userOrders = await getOrdersByUserId(user.id);
                    setOrders(userOrders);
                } catch (error) {
                    console.error("Failed to fetch orders:", error);
                } finally {
                    setLoading(false);
                }
            };
            fetchOrders();
        }
    }, [user]);

    if (loading) return <p>Loading your orders...</p>;

    return (
        <div className="order-history-page">
            <h1>My Orders</h1>
            {orders.length === 0 ? (
                <p>You have no orders.</p>
            ) : (
                <div className="order-list">{orders.map(order => <OrderCard key={order.id} order={order} />)}</div>
            )}
        </div>
    );
};

export default OrderHistoryPage;