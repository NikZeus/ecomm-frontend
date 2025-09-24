import { Link, useNavigate } from 'react-router-dom';
import './Layout.css';
import { useCart } from '../../context/CartContext';

const Layout = ({ user, onLogout, children }) => {
    const { cartCount } = useCart();
    const navigate = useNavigate();

    const handleLogoutClick = () => {
        onLogout();
        navigate('/login');
    };

    return (
        <div className="app-layout">
            <header className="app-header">
                <div className="logo">
                    <Link to={user ? (user.role === 'admin' ? '/admin/inventory' : '/') : '/login'}>
                        BrilliantlySavvy
                    </Link>
                </div>
                <nav className="main-nav">
                    <ul>
                        {user ? (
                            <>
                                {user.role === 'customer' && (
                                    <>
                                        <li>
                                            <Link to="/" className="nav-link">Products</Link>
                                        </li>
                                        <li>
                                            <Link to="/orders" className="nav-link">My Orders</Link>
                                        </li>
                                        <li>
                                            <Link to="/cart" className="nav-link">
                                                Cart {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to="/profile" className="nav-link">Profile</Link>
                                        </li>
                                    </>
                                )}
                                {user.role === 'admin' && (
                                    <>
                                        <li><Link to="/admin/inventory" className="nav-link">Inventory</Link></li>
                                        <li><Link to="/admin/orders" className="nav-link">Orders</Link></li>
                                        <li><Link to="/admin/users" className="nav-link">Users</Link></li>
                                    </>
                                )}
                                <li>
                                    <button onClick={handleLogoutClick} className="nav-link logout-btn">Logout</button>
                                </li>
                            </>
                        ) : (
                            <li>
                                <Link to="/login" className="nav-link">Login</Link>
                            </li>
                        )}
                    </ul>
                </nav>
            </header>
            <main className="app-content">{children}</main>
            <footer className="app-footer">
                <p>&copy; {new Date().getFullYear()} BrilliantlySavvy. All rights reserved.</p>
                <div className="footer-links">
                    <Link to="/about">About Us</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/privacy">Privacy Policy</Link>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
