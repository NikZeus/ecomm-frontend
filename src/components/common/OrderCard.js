import React from 'react';
import './OrderCard.css';

const OrderCard = ({ order = {} }) => {
    const { id, date, total, status, items } = order;

    const handleViewDetails = () => {
        // In a real app, you would navigate to an order details page e.g. /orders/101
        alert(`Viewing details for order #${id}. (Functionality to be implemented)`);
        console.log(`Viewing details for order #${id}`);
    };

    const handleReturnItems = () => {
        alert(`Initiating return for items in order #${id}. (Functionality to be implemented)`);
        console.log(`Returning items for order #${id}`);
    };

    return (
        <div className="order-card">
            <div className="order-header">
                <h3>Order #{id}</h3>
                <p>Date: {new Date(date).toLocaleDateString()}</p>
                <p>Total: €{total.toFixed(2)}</p>
                <p>Status: <span className={`status status-${status.toLowerCase()}`}>{status}</span></p>
            </div>
            <div className="order-items">
                <h4>Items:</h4>
                <ul>
                    {items && items.map(item => (
                        <li key={item.productId}>{item.name} (x{item.quantity})</li>
                    ))}
                </ul>
            </div>
            <div className="order-actions">
                <button className="btn-details" onClick={handleViewDetails}>View Details</button>
                <button className="btn-return" onClick={handleReturnItems}>Return Items</button>
            </div>
        </div>
    );
};

export default OrderCard;