import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container">
      <section style={{ textAlign: 'center', padding: '3rem 0' }}>
        <h1 className="page-title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          Discover Your Next Journey
        </h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '560px', margin: '0 auto 2rem' }}>
          Book travel packages with ease. No payment required at checkout — confirm your trip and we&apos;ll take care of the rest.
        </p>
        <Link to="/packages" className="btn btn-primary">Browse Packages</Link>
      </section>
    </div>
  );
}
