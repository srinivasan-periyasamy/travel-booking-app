import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { api } from '../../api/client';
import { formatDate } from '../../utils/format';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.admin.dashboard()
      .then(setData)
      .catch(() => toast.error('Failed to load dashboard'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
      </div>
    );
  }
  if (!data) return null;

  const { totalBookings, totalPackages, totalUsers, upcomingBookings, statusSummary } = data;

  return (
    <>
      <h1 className="page-title">Admin Dashboard</h1>
      <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card card-body">
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Bookings</p>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{totalBookings}</p>
        </div>
        <div className="card card-body">
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Active Packages</p>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{totalPackages}</p>
        </div>
        <div className="card card-body">
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Users</p>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{totalUsers}</p>
        </div>
      </div>
      {statusSummary && Object.keys(statusSummary).length > 0 && (
        <div className="card card-body" style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '0.75rem' }}>Status summary</h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {Object.entries(statusSummary).map(([status, count]) => (
              <span key={status} className="badge badge-muted">{status}: {count}</span>
            ))}
          </div>
        </div>
      )}
      <div className="card card-body">
        <h3 style={{ marginBottom: '1rem' }}>Upcoming bookings</h3>
        {upcomingBookings?.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'left' }}>
                <th style={{ padding: '0.5rem 0' }}>Ref</th>
                <th style={{ padding: '0.5rem 0' }}>Customer</th>
                <th style={{ padding: '0.5rem 0' }}>Package</th>
                <th style={{ padding: '0.5rem 0' }}>Travel date</th>
              </tr>
            </thead>
            <tbody>
              {upcomingBookings.map((b) => (
                <tr key={b.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <td style={{ padding: '0.5rem 0' }}>{b.booking_reference}</td>
                  <td style={{ padding: '0.5rem 0' }}>{b.User?.name}</td>
                  <td style={{ padding: '0.5rem 0' }}>{b.Package?.title}</td>
                  <td style={{ padding: '0.5rem 0' }}>{formatDate(b.travel_date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p style={{ color: 'var(--text-muted)' }}>No upcoming bookings.</p>
        )}
      </div>
    </>
  );
}
