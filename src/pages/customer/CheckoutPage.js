import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CheckoutPage.css';

const CheckoutPage = () => {
    const { cartItems, clearCart } = useCart();
    const navigate = useNavigate();
    const [shippingInfo, setShippingInfo] = useState({
        name: '',
        address: '',
        city: '',
        postalCode: '',
        country: '',
    });
    const [paymentInfo, setPaymentInfo] = useState({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
    });

    const handleShippingChange = (e) => {
        setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
    };

    const handlePaymentChange = (e) => {
        setPaymentInfo({ ...paymentInfo, [e.target.name]: e.target.value });
    };

    const calculateSubtotal = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    const subtotal = calculateSubtotal();
    const shippingCost = subtotal > 50 ? 0 : 5; // Example: Free shipping for orders over €50
    const total = subtotal + shippingCost;

    const handleSubmitOrder = (e) => {
        e.preventDefault();
        // Basic validation
        if (Object.values(shippingInfo).some(field => field === '') || Object.values(paymentInfo).some(field => field === '')) {
            alert('Please fill out all shipping and payment fields.');
            return;
        }

        console.log('Order Submitted:', {
            shippingInfo,
            paymentInfo,
            items: cartItems,
            total,
        });

        alert('Order placed successfully! Thank you for your purchase.');
        clearCart();
        navigate('/orders'); // Redirect to order history page
    };

    if (cartItems.length === 0) {
        return (
            <div className="checkout-page-empty">
                <h2>Your cart is empty.</h2>
                <p>Add items to your cart before proceeding to checkout.</p>
            </div>
        );
    }

    return (
        <div className="checkout-page">
            <h1>Checkout</h1>
            <div className="checkout-container">
                <div className="checkout-form-section">
                    <form onSubmit={handleSubmitOrder}>
                        <div className="form-group">
                            <h2>Shipping Information</h2>
                            <input type="text" name="name" placeholder="Full Name" value={shippingInfo.name} onChange={handleShippingChange} required />
                            <input type="text" name="address" placeholder="Street Address" value={shippingInfo.address} onChange={handleShippingChange} required />
                            <input type="text" name="city" placeholder="City" value={shippingInfo.city} onChange={handleShippingChange} required />
                            <input type="text" name="postalCode" placeholder="Postal Code" value={shippingInfo.postalCode} onChange={handleShippingChange} required />
                            <input type="text" name="country" placeholder="Country" value={shippingInfo.country} onChange={handleShippingChange} required />
                        </div>

                        <div className="form-group">
                            <h2>Payment Details</h2>
                            <input type="text" name="cardNumber" placeholder="Card Number" value={paymentInfo.cardNumber} onChange={handlePaymentChange} required />
                            <input type="text" name="expiryDate" placeholder="MM/YY" value={paymentInfo.expiryDate} onChange={handlePaymentChange} required />
                            <input type="text" name="cvv" placeholder="CVV" value={paymentInfo.cvv} onChange={handlePaymentChange} required />
                        </div>
                        <button type="submit" className="btn btn-primary place-order-btn">Place Order</button>
                    </form>
                </div>
                <div className="order-summary-section">
                    <h2>Order Summary</h2>
                    {cartItems.map(item => (
                        <div key={item.id} className="summary-item">
                            <span>{item.title} (x{item.quantity})</span>
                            <span>€{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                    <hr />
                    <div className="summary-total">
                        <span>Subtotal</span>
                        <span>€{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-total">
                        <span>Shipping</span>
                        <span>€{shippingCost.toFixed(2)}</span>
                    </div>
                    <hr />
                    <div className="summary-total grand-total">
                        <span>Total</span>
                        <span>€{total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;