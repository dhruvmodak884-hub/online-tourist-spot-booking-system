import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icons';
import { CATEGORIES, MONTHS, PLACES } from '../data/places';
import { useTrip } from '../context/TripContext';

export function Dashboard() {
  const { savedIds, bookings } = useTrip();
  const [zoneFilter, setZoneFilter] = useState('All');

  const totalVisitors = useMemo(
    () => PLACES.reduce((sum, p) => sum + p.visitorsPerMonth, 0),
    [],
  );

  const avgRating = useMemo(
    () => (PLACES.reduce((sum, p) => sum + p.rating, 0) / PLACES.length).toFixed(2),
    [],
  );

  const totalRevenue = useMemo(
    () => bookings.reduce((sum, b) => sum + b.total, 0),
    [bookings],
  );

  const categoryTotals = useMemo(() => {
    const map = {};
    for (const cat of CATEGORIES.slice(1)) map[cat] = 0;
    for (const place of PLACES) {
      map[place.category] = (map[place.category] || 0) + place.visitorsPerMonth;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, []);

  const maxCat = Math.max(...categoryTotals.map(([, val]) => val), 1);

  const zoneTotals = useMemo(() => {
    const map = {};
    for (const place of PLACES) {
      map[place.zone] = (map[place.zone] || 0) + place.visitorsPerMonth;
    }
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, []);

  const maxZone = Math.max(...zoneTotals.map(([, val]) => val), 1);

  const monthlyCity = useMemo(
    () =>
      MONTHS.map((month, idx) => ({
        month,
        total: PLACES.reduce((sum, p) => sum + p.monthlyTrend[idx], 0),
      })),
    [],
  );

  const maxMonthly = Math.max(...monthlyCity.map((m) => m.total), 1);

  const tableRows = useMemo(
    () => (zoneFilter === 'All' ? PLACES : PLACES.filter((p) => p.zone === zoneFilter)),
    [zoneFilter],
  );

  return (
    <section>
      <div className="section-head">
        <div>
          <h1>City Insights Dashboard</h1>
          <p className="muted">
            Visitor analytics, category distribution, and a printable landmark directory.
          </p>
        </div>
        <button type="button" className="btn ghost sm no-print" onClick={() => window.print()}>
          <Icon name="printer" size={16} />
          Print report
        </button>
      </div>

      <p className="print-only small muted" style={{ marginBottom: 12 }}>
        Explore Kolkata • Printable Summary Report
      </p>

      <div className="grid grid-4">
        <div className="card stat">
          <div className="stat-label">Monthly Landmark Visits</div>
          <div className="stat-value">{(totalVisitors / 1000000).toFixed(2)}M</div>
          <div className="stat-delta">+12.4% winter season</div>
        </div>
        <div className="card stat">
          <div className="stat-label">Average Rating</div>
          <div className="stat-value">{avgRating} ★</div>
          <div className="stat-delta">Across {PLACES.length} stops</div>
        </div>
        <div className="card stat">
          <div className="stat-label">Saved in Your Trip</div>
          <div className="stat-value">{savedIds.length}</div>
          <div className="stat-delta">
            <Link to="/planner" style={{ color: '#16703c' }}>Manage itinerary →</Link>
          </div>
        </div>
        <div className="card stat">
          <div className="stat-label">Guided Tour Bookings</div>
          <div className="stat-value">₹{totalRevenue.toLocaleString('en-IN')}</div>
          <div className="stat-delta">{bookings.length} active reservation(s)</div>
        </div>
      </div>

      <div className="split" style={{ marginTop: 20 }}>
        <div className="card pad-lg">
          <h2 style={{ marginTop: 0 }}>Visitors by Category</h2>
          <p className="muted small">Estimated monthly footfall across all curated attractions.</p>
          <div className="bars">
            {categoryTotals.map(([cat, val]) => (
              <div key={cat} className="bar">
                <span>{cat}</span>
                <div className="bar-track">
                  <i style={{ width: `${Math.round((val / maxCat) * 100)}%` }} />
                </div>
                <strong>{Math.round(val / 1000)}k</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="card pad-lg">
          <h2 style={{ marginTop: 0 }}>Visitors by Zone</h2>
          <p className="muted small">Distribution of footfall across Kolkata neighborhoods.</p>
          <div className="bars">
            {zoneTotals.map(([z, val]) => (
              <div key={z} className="bar">
                <span>{z}</span>
                <div className="bar-track">
                  <i style={{ width: `${Math.round((val / maxZone) * 100)}%` }} />
                </div>
                <strong>{Math.round(val / 1000)}k</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card pad-lg" style={{ marginTop: 20 }}>
        <h2 style={{ marginTop: 0 }}>Seasonal Demand Across the Year</h2>
        <p className="muted small">Combined monthly visitor index (thousands) highlighting Durga Puja and winter peak.</p>
        <div className="bars">
          {monthlyCity.map((item) => (
            <div key={item.month} className="bar">
              <span>{item.month}</span>
              <div className="bar-track">
                <i style={{ width: `${Math.round((item.total / maxMonthly) * 100)}%` }} />
              </div>
              <strong>{item.total.toLocaleString('en-IN')}k</strong>
            </div>
          ))}
        </div>
      </div>

      <div className="card pad-lg" style={{ marginTop: 20 }}>
        <div className="row between wrap" style={{ marginTop: 0 }}>
          <h2 style={{ margin: 0 }}>Landmark Directory</h2>
          <select
            className="no-print"
            aria-label="Filter directory by zone"
            style={{ width: 'auto', minWidth: 180 }}
            value={zoneFilter}
            onChange={(e) => setZoneFilter(e.target.value)}
          >
            <option value="All">All Zones</option>
            {zoneTotals.map(([z]) => (
              <option key={z} value={z}>{z}</option>
            ))}
          </select>
        </div>

        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Landmark</th>
                <th>Category</th>
                <th>Zone</th>
                <th>Entry Fee</th>
                <th>Duration</th>
                <th>Rating</th>
                <th>Monthly Visits</th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((p) => (
                <tr key={p.id}>
                  <td>
                    <Link to={`/places/${p.id}`} style={{ fontWeight: 600, color: '#0a1c3d', textDecoration: 'none' }}>
                      {p.name}
                    </Link>
                  </td>
                  <td><span className="tag">{p.category}</span></td>
                  <td>{p.zone}</td>
                  <td>{p.entryFee === 0 ? 'Free' : `₹${p.entryFee}`}</td>
                  <td>{p.duration}</td>
                  <td className="stars">★ {p.rating}</td>
                  <td>{p.visitorsPerMonth.toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
