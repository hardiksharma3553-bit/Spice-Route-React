import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useRestaurant } from '../context/RestaurantContext';
import Footer from './Footer';

export default function Layout() {
  const { itemCount } = useCart();
  const { toast } = useRestaurant();
  const [theme, setTheme] = useState(() => window.localStorage.getItem('spice-route-theme') || 'light');
  const [user, setUser] = useState(() => { try { return JSON.parse(window.localStorage.getItem('spice-route-user') || 'null'); } catch { return null; } });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('spice-route-theme', theme);
  }, [theme]);

  useEffect(() => {
    const syncUser = () => { try { setUser(JSON.parse(window.localStorage.getItem('spice-route-user') || 'null')); } catch { setUser(null); } };
    window.addEventListener('spice-user-change', syncUser);
    return () => window.removeEventListener('spice-user-change', syncUser);
  }, []);

  const links = [
    ['/', 'Home'], ['/menu', 'Menu'], ['/order', 'Order'], ['/history', 'History'], ['/bill', 'Bill'],
    ['/kitchen', 'Kitchen View'], ['/tables', 'Table Status']
  ];

  return (
    <>
      <header className="navbar">
        <Link className="logo" to="/" aria-label="Spice Route home"><span className="logo-mark">SR</span><span>SPICE ROUTE</span></Link>
        <nav className="nav-links" aria-label="Main navigation">
          {links.map(([path, label]) => (
            <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="navbar-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme(current => current === 'light' ? 'dark' : 'light')}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            <span className="theme-icon" aria-hidden="true">{theme === 'light' ? '☾' : '☀'}</span>
          </button>
          {user ? <div className="user-greeting"><span>{new Date().getHours() < 12 ? 'GOOD MORNING' : new Date().getHours() < 17 ? 'GOOD AFTERNOON' : 'GOOD EVENING'},</span><strong>{user.name}</strong><button type="button" onClick={() => { window.localStorage.removeItem('spice-route-user'); window.dispatchEvent(new Event('spice-user-change')); }}>Log out</button></div> : <><NavLink className="account-link" to="/login">Login</NavLink><NavLink className="account-link account-link-primary" to="/signup">Sign up</NavLink></>}
          <NavLink className="cart-indicator" to="/order" aria-label={`View cart, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}>
            <svg className="cart-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 1.9-1.4L21 8H6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="10" cy="20" r="1.2" fill="currentColor" /><circle cx="18" cy="20" r="1.2" fill="currentColor" />
            </svg>
            <span className="cart-label">Cart</span>
            <span className="cart-count" key={itemCount}>{itemCount}</span>
          </NavLink>
        </div>
      </header>
      <main><Outlet /></main>
      <Footer />
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}
