import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', textAlign: 'center', padding: '0 24px' }}>
      <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(80px, 15vw, 160px)', color: 'var(--primary)', lineHeight: 1, marginBottom: 8 }}>
        404
      </div>
      <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 400, marginBottom: 8 }}>
        This page is off the menu.
      </h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 32, maxWidth: 380, lineHeight: 1.6 }}>
        The page you're looking for doesn't exist or has been moved. Let's get you back to the good stuff.
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
        <Link to="/restaurants" className="btn btn-secondary">Explore Menu</Link>
      </div>
    </div>
  );
}
