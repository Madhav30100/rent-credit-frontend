import { Link, Outlet } from 'react-router-dom';

const PublicLayout = () => {
  return (
    <div style={{ minHeight: '100vh', background: '#0b1220', color: '#fff', fontFamily: 'Arial, sans-serif' }}>
      <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'space-between', alignItems: 'center', padding: '16px 30px', borderBottom: '1px solid #1f2a44' }}>
        <Link to="/" style={{ color: '#4ade80', fontWeight: 'bold', fontSize: '20px', textDecoration: 'none' }}>
          Kirovva
        </Link>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
          <Link to="/about" style={{ color: '#cbd5e1', textDecoration: 'none' }}>About</Link>
          <Link to="/services" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Services</Link>
          <Link to="/blog" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Blog</Link>
          <Link to="/careers" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Careers</Link>
          <Link to="/partners" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Partners</Link>
          <Link to="/testimonials" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Testimonials</Link>
          <Link to="/faqs" style={{ color: '#cbd5e1', textDecoration: 'none' }}>FAQs</Link>
          <Link to="/contact" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Contact</Link>
          <Link to="/login" style={{ padding: '8px 14px', border: '1px solid #334155', color: '#fff', textDecoration: 'none', borderRadius: '6px' }}>Login</Link>
          <Link to="/register" style={{ padding: '8px 14px', background: '#22c55e', color: '#fff', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold' }}>Get Started</Link>
        </div>
      </nav>

      <main style={{ maxWidth: '1100px', margin: 'auto', padding: '40px 20px' }}>
        <Outlet />
      </main>

      <footer style={{ borderTop: '1px solid #1f2a44', padding: '20px', textAlign: 'center', color: '#94a3b8', fontSize: '14px' }}>
        © {new Date().getFullYear()} Kirovva. All rights reserved.
      </footer>
    </div>
  );
};

export default PublicLayout;