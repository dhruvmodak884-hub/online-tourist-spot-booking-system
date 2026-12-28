import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icons';
import { useAuth } from '../context/AuthContext';
import { useTrip } from '../context/TripContext';
import { useToast } from '../context/ToastContext';

export function Login() {
  const { user, login, logout } = useAuth();
  const { savedIds, bookings } = useTrip();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Kolkata');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');

  if (user) {
    return (
      <section>
        <div className="card form center" style={{ maxWidth: 520 }}>
          <div className="feature-icon" style={{ margin: '0 auto' }}>
            <Icon name="user" size={28} />
          </div>
          <h1 style={{ margin: '6px 0' }}>Welcome back, {user.name}</h1>
          <p className="muted">{user.email} • Based in {user.city}</p>
          <div className="meta-list" style={{ width: '100%' }}>
            <div className="meta-item">
              <span>Saved Stops</span>
              <strong>{savedIds.length} landmarks</strong>
            </div>
            <div className="meta-item">
              <span>Reservations</span>
              <strong>{bookings.length} trips</strong>
            </div>
            <div className="meta-item">
              <span>Member Since</span>
              <strong>{user.joinedAt}</strong>
            </div>
          </div>
          <div className="row wrap" style={{ justifyContent: 'center' }}>
            <Link to="/planner" className="btn">Open Trip Planner</Link>
            <Link to="/dashboard" className="btn ghost">View Dashboard</Link>
            <button
              type="button"
              className="btn danger"
              onClick={() => {
                logout();
                showToast('Signed out.');
              }}
            >
              Sign out
            </button>
          </div>
        </div>
      </section>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'register' && !name.trim()) {
      setError('Please enter your name to create an account.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    login({
      name: mode === 'register' ? name.trim() : email.split('@')[0],
      email: email.trim(),
      city: city.trim() || 'Kolkata',
      remember,
    });
    showToast(mode === 'register' ? 'Account created! Welcome to Explore Kolkata.' : 'Signed in successfully!');
    navigate('/planner');
  };

  return (
    <section>
      <form className="card form" onSubmit={handleSubmit}>
        <div className="center">
          <h1 style={{ margin: '0 0 6px' }}>
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </h1>
          <p className="muted small">
            Demo sign-in persists locally in your browser so you can save itineraries.
          </p>
        </div>

        <div className="pill-tabs" style={{ justifyContent: 'center', margin: '4px 0' }}>
          <button
            type="button"
            className={`pill${mode === 'login' ? ' active' : ''}`}
            onClick={() => {
              setMode('login');
              setError('');
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`pill${mode === 'register' ? ' active' : ''}`}
            onClick={() => {
              setMode('register');
              setError('');
            }}
          >
            Register
          </button>
        </div>

        {mode === 'register' && (
          <>
            <div>
              <label htmlFor="auth-name">Full Name</label>
              <input
                id="auth-name"
                type="text"
                placeholder="e.g., Sohini Das"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="auth-city">Home City</label>
              <input
                id="auth-city"
                type="text"
                placeholder="e.g., Kolkata"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
          </>
        )}

        <div>
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            type="email"
            placeholder="traveler@kolkata.in"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="auth-password">Password</label>
          <div className="password">
            <input
              id="auth-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              <Icon name={showPassword ? 'eye-off' : 'eye'} size={18} />
            </button>
          </div>
        </div>

        <label className="choice">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          <span>Keep me signed in on this device</span>
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn gold">
          {mode === 'login' ? 'Sign In' : 'Create Traveler Account'}
        </button>

        <button
          type="button"
          className="btn ghost sm"
          onClick={() => {
            login({ name: 'Guest Traveler', email: 'guest@explorekolkata.in', city: 'Kolkata' });
            showToast('Signed in as Guest Traveler.');
            navigate('/planner');
          }}
        >
          Continue with Demo Account
        </button>
      </form>
    </section>
  );
}
