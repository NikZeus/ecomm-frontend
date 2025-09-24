import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = ({ user, onLogout }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout();
        navigate('/login');
    };

    return (
        <header className="app-header">
            <Link to="/" className="header-logo">BrilliantlySavvy</Link>
            <nav>
                {user ? (
                    <>
                        {user.role === 'admin' ? (
                            <>
                                <Link to="/admin/inventory">Inventory</Link>
                                <Link to="/admin/orders">Orders</Link>
                                <Link to="/admin/users">Users</Link>
                            </>
                        ) : (
                            <>
                                <Link to="/">Products</Link>
                                <Link to="/orders">My Orders</Link>
                                <Link to="/profile">Profile</Link>
                            </>
                        )}
                        <button onClick={handleLogout} className="logout-button">Logout</button>
                    </>
                ) : (
                    <Link to="/login">Login</Link>
                )}
            </nav>
        </header>
    );
};

export default Header;