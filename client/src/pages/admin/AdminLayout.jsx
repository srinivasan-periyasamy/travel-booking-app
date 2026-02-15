import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';

const nav = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/packages', label: 'Packages' },
  { to: '/admin/bookings', label: 'Bookings' },
  { to: '/admin/users', label: 'Users' },
];

export default function AdminLayout() {
  return (
    <div className="container">
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <aside style={{ minWidth: '200px' }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {nav.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                style={({ isActive }) => ({
                  padding: '0.6rem 1rem',
                  borderRadius: 'var(--radius)',
                  color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                  background: isActive ? 'rgba(29,155,240,0.1)' : 'transparent',
                })}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
