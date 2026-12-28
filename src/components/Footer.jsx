import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer>
      <div style={{ fontFamily: 'Georgia, serif', fontSize: 20, color: '#fff' }}>
        Explore <span style={{ color: '#d4a017' }}>Kolkata</span>
      </div>
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/explore">Landmarks</Link>
        <Link to="/planner">Trip Planner</Link>
        <Link to="/dashboard">City Insights</Link>
        <Link to="/login">Account</Link>
      </div>
      <p className="small" style={{ color: '#b7c7e4' }}>
        City of Joy Travel Guide • Built with React, Vite &amp; Framer Motion
      </p>
    </footer>
  );
}
