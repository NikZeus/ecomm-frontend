import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CartPage.css';

const CartPage = () => {
    const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
    };

    if (cartItems.length === 0) {
        return (
            <div className="cart-page cart-empty">
                <h1>Your Cart is Empty</h1>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <Link to="/" className="btn btn-primary">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <h1>Shopping Cart</h1>
            <div className="cart-container">
                <table className="cart-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Total</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {cartItems.map(item => {
                            const imageUrl = item.images && item.images.length > 0 ? item.images[0] : 'https://placehold.co/600x400?text=No+Image';
                            return (
                                <tr key={item.id}>
                                    <td className="cart-item-info">
                                        <img src={imageUrl} alt={item.title} className="cart-item-image" />
                                        <span>{item.title}</span>
                                    </td>
                                    <td>
                                        <div className="quantity-control">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="quantity-btn">-</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="quantity-btn">+</button>
                                        </div>
                                    </td>
                                    <td className="text-right">€{item.price.toFixed(2)}</td>
                                    <td className="text-right">€{(item.price * item.quantity).toFixed(2)}</td>
                                    <td className="text-right">
                                        <button onClick={() => removeFromCart(item.id)} className="remove-btn">Remove</button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="cart-summary">
                <button onClick={clearCart} className="btn btn-secondary">
                    Clear Cart
                </button>
                <div className="cart-total">
                    <p>Total: €{calculateTotal()}</p>
                    <Link to="/checkout" className="btn btn-primary">
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CartPage;