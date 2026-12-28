import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTrip } from '../context/TripContext';
import { useToast } from '../context/ToastContext';
import { Icon } from './Icons';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { savedIds } = useTrip();
  const { showToast } = useToast();

  const close = () => setOpen(false);

  const handleLogout = () => {
    logout();
    close();
    showToast('Signed out successfully.');
  };

  return (
    <header className="nav">
      <Link to="/" className="logo" onClick={close}>
        <Icon name="globe" size={24} />
        Explore <span>Kolkata</span>
      </Link>

      <button
        type="button"
        className="menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <Icon name={open ? 'close' : 'menu'} size={24} />
      </button>

      <nav className={open ? 'open' : ''}>
        <NavLink to="/" end onClick={close}>
          Home
        </NavLink>
        <NavLink to="/explore" onClick={close}>
          Explore
        </NavLink>
        <NavLink to="/planner" onClick={close}>
          Trip Planner
          {savedIds.length > 0 && <span className="nav-badge">{savedIds.length}</span>}
        </NavLink>
        <NavLink to="/dashboard" onClick={close}>
          Dashboard
        </NavLink>
        {user ? (
          <div className="nav-user">
            <span>Hi, {user.name.split(' ')[0]}</span>
            <button type="button" className="btn sm outline-light" onClick={handleLogout}>
              Sign out
            </button>
          </div>
        ) : (
          <NavLink to="/login" className="btn sm gold" onClick={close}>
            Sign In
          </NavLink>
        )}
      </nav>
    </header>
  );
}
