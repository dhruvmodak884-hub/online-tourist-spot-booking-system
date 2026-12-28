import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Photo } from '../components/Photo';
import { Icon } from '../components/Icons';
import { PLACES } from '../data/places';
import { useTrip } from '../context/TripContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const PACKAGES = [
  { id: 'Heritage & Riverfront', pricePerGuest: 850, desc: 'Curated route covering colonial landmarks & sunset ferry.' },
  { id: 'Food & North Kolkata', pricePerGuest: 950, desc: 'Tasting walk through heritage cafés, book lanes & sweet shops.' },
  { id: 'Spiritual River Trail', pricePerGuest: 650, desc: 'Peaceful morning circuit linking Dakshineswar and Belur Math.' },
];

export function TripPlanner() {
  const { savedIds, togglePlace, removePlace, clearTrip, bookings, addBooking, cancelBooking } = useTrip();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    traveler: user?.name || '',
    email: user?.email || '',
    date: '2026-12-12',
    guests: 2,
    packageType: PACKAGES[0].id,
    guide: true,
    notes: '',
  });
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const savedPlaces = useMemo(
    () => PLACES.filter((place) => savedIds.includes(place.id)),
    [savedIds],
  );

  const unselectedPlaces = useMemo(
    () => PLACES.filter((place) => !savedIds.includes(place.id)).slice(0, 4),
    [savedIds],
  );

  const entryTotal = savedPlaces.reduce((sum, p) => sum + p.entryFee, 0) * Number(form.guests || 1);
  const pkg = PACKAGES.find((p) => p.id === form.packageType) || PACKAGES[0];
  const guideCost = form.guide ? 600 : 0;
  const estimatedTotal = pkg.pricePerGuest * Number(form.guests || 1) + guideCost + entryTotal;

  const handleChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.traveler.trim() || !form.email.includes('@')) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    if (!form.date) {
      setError('Please select a travel date.');
      return;
    }
    if (savedPlaces.length === 0) {
      setError('Add at least one landmark to your itinerary before booking.');
      return;
    }

    const record = addBooking({
      traveler: form.traveler.trim(),
      email: form.email.trim(),
      date: form.date,
      guests: Number(form.guests),
      packageType: form.packageType,
      guide: form.guide,
      stops: savedPlaces.map((p) => p.id),
      total: estimatedTotal,
      notes: form.notes.trim(),
    });

    setConfirmation(record);
    showToast(`Booking ${record.id} confirmed for ${record.date}!`);
  };

  return (
    <section>
      <div className="section-head">
        <div>
          <h1>Trip Planner &amp; Booking</h1>
          <p className="muted">
            Organize your saved Kolkata stops and reserve a guided heritage experience.
          </p>
        </div>
        <button type="button" className="btn ghost sm no-print" onClick={() => window.print()}>
          <Icon name="printer" size={16} />
          Print itinerary
        </button>
      </div>

      <div className="split">
        <div className="card pad-lg">
          <div className="row between" style={{ marginTop: 0 }}>
            <h2 style={{ margin: 0 }}>Your Itinerary ({savedPlaces.length})</h2>
            {savedPlaces.length > 0 && (
              <button
                type="button"
                className="btn ghost sm no-print"
                onClick={() => {
                  clearTrip();
                  showToast('Cleared itinerary stops.');
                }}
              >
                Clear all
              </button>
            )}
          </div>

          {savedPlaces.length === 0 ? (
            <div className="empty">
              <p className="muted">No landmarks saved yet. Pick a few below or explore the full guide.</p>
              <Link to="/explore" className="btn sm" style={{ marginTop: 10 }}>
                Browse Landmarks
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
              {savedPlaces.map((place, idx) => (
                <div key={place.id} className="itinerary-item">
                  <div className="row" style={{ marginTop: 0, flex: 1 }}>
                    <strong className="muted" style={{ minWidth: 20 }}>{idx + 1}.</strong>
                    <Photo place={place} label="" credit="" />
                    <div>
                      <Link to={`/places/${place.id}`} style={{ fontWeight: 700, color: '#0a1c3d', textDecoration: 'none' }}>
                        {place.name}
                      </Link>
                      <div className="small muted">
                        {place.zone} • {place.duration} • {place.entryFee === 0 ? 'Free' : `₹${place.entryFee}`}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn danger sm no-print"
                    onClick={() => {
                      removePlace(place.id);
                      showToast(`Removed ${place.name}.`);
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          {unselectedPlaces.length > 0 && (
            <div className="no-print" style={{ marginTop: 22 }}>
              <h3>Quick suggestions to add</h3>
              <div className="row wrap">
                {unselectedPlaces.map((place) => (
                  <button
                    key={place.id}
                    type="button"
                    className="pill"
                    onClick={() => {
                      togglePlace(place.id);
                      showToast(`Added ${place.name} to your trip.`);
                    }}
                  >
                    + {place.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <form className="card form wide no-print" style={{ margin: 0, maxWidth: 'none' }} onSubmit={handleSubmit}>
          <h2 style={{ margin: 0 }}>Reserve Guided Tour</h2>

          {confirmation && (
            <div className="tip-box" style={{ background: '#ecfdf3', borderLeftColor: '#16703c', margin: 0 }}>
              <strong className="success">Booking confirmed — {confirmation.id}!</strong>
              <p className="small">
                Reserved for {confirmation.guests} traveler(s) on {confirmation.date} ({confirmation.packageType}).
                Total estimate: <strong>₹{confirmation.total.toLocaleString('en-IN')}</strong>.
              </p>
            </div>
          )}

          <div className="form-grid">
            <div>
              <label htmlFor="tp-name">Full Name</label>
              <input
                id="tp-name"
                type="text"
                placeholder="e.g., Arjun Mukherjee"
                value={form.traveler}
                onChange={handleChange('traveler')}
                required
              />
            </div>
            <div>
              <label htmlFor="tp-email">Email</label>
              <input
                id="tp-email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange('email')}
                required
              />
            </div>
          </div>

          <div className="form-grid">
            <div>
              <label htmlFor="tp-date">Preferred Date</label>
              <input
                id="tp-date"
                type="date"
                value={form.date}
                onChange={handleChange('date')}
                required
              />
            </div>
            <div>
              <label htmlFor="tp-guests">Travelers</label>
              <input
                id="tp-guests"
                type="number"
                min="1"
                max="12"
                value={form.guests}
                onChange={handleChange('guests')}
              />
            </div>
          </div>

          <div>
            <label htmlFor="tp-package">Experience Package</label>
            <select id="tp-package" value={form.packageType} onChange={handleChange('packageType')}>
              {PACKAGES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.id} (₹{item.pricePerGuest}/guest)
                </option>
              ))}
            </select>
            <p className="small muted" style={{ marginTop: 4 }}>{pkg.desc}</p>
          </div>

          <label className="choice">
            <input type="checkbox" checked={form.guide} onChange={handleChange('guide')} />
            <span>Add certified local historian guide (+₹600 flat)</span>
          </label>

          <div>
            <label htmlFor="tp-notes">Special Notes (optional)</label>
            <textarea
              id="tp-notes"
              rows={2}
              placeholder="Photography stops, vegetarian food preference, accessibility needs..."
              value={form.notes}
              onChange={handleChange('notes')}
            />
          </div>

          <div className="meta-item">
            <div className="row between" style={{ marginTop: 0 }}>
              <span>Estimated Total ({form.guests} guest{Number(form.guests) > 1 ? 's' : ''})</span>
              <strong style={{ fontSize: 18 }}>₹{estimatedTotal.toLocaleString('en-IN')}</strong>
            </div>
            <span className="small muted">
              Includes package (₹{(pkg.pricePerGuest * Number(form.guests || 1)).toLocaleString('en-IN')}),
              entry fees (₹{entryTotal.toLocaleString('en-IN')})
              {form.guide ? ', and historian guide (₹600)' : ''}.
            </span>
          </div>

          {error && <p className="error">{error}</p>}

          <button type="submit" className="btn gold">
            Confirm Trip Reservation
          </button>
        </form>
      </div>

      <div className="card pad-lg" style={{ marginTop: 24 }}>
        <h2 style={{ marginTop: 0 }}>Recent Reservations</h2>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Ref</th>
                <th>Traveler</th>
                <th>Package</th>
                <th>Date</th>
                <th>Guests</th>
                <th>Stops</th>
                <th>Total</th>
                <th>Status</th>
                <th className="no-print">Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td><strong>{b.id}</strong></td>
                  <td>{b.traveler}</td>
                  <td>{b.packageType}</td>
                  <td>{b.date}</td>
                  <td>{b.guests}</td>
                  <td>{b.stops.length}</td>
                  <td>₹{b.total.toLocaleString('en-IN')}</td>
                  <td>
                    <span className={`tag ${b.status === 'Confirmed' ? 'green' : ''}`}>{b.status}</span>
                  </td>
                  <td className="no-print">
                    <button
                      type="button"
                      className="btn danger sm"
                      onClick={() => {
                        cancelBooking(b.id);
                        showToast(`Canceled reservation ${b.id}.`);
                      }}
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={9} className="muted center">No reservations yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
