import React, { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="nav-brand">
          <h1>Warehouse Management</h1>
        </div>
        <ul className="nav-menu">
          <li className={`nav-item ${location.pathname === '/items' ? 'active' : ''}`}>
            <Link to="/items" className="nav-link">Items</Link>
          </li>
          <li className={`nav-item ${location.pathname === '/variants' ? 'active' : ''}`}>
            <Link to="/variants" className="nav-link">Variants</Link>
          </li>
          <li className={`nav-item ${location.pathname === '/sales' ? 'active' : ''}`}>
            <Link to="/sales" className="nav-link">Sales</Link>
          </li>
        </ul>
      </nav>
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;