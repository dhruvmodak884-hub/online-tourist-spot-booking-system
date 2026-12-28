import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Photo } from '../components/Photo';
import { Icon } from '../components/Icons';
import { CATEGORIES, PLACES, ZONES } from '../data/places';
import { useTrip } from '../context/TripContext';
import { useToast } from '../context/ToastContext';

export function Explore() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [zone, setZone] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const { savedIds, togglePlace } = useTrip();
  const { showToast } = useToast();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PLACES.filter((p) => {
      const matchCategory = category === 'All' || p.category === category;
      const matchZone = zone === 'All' || p.zone === zone;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.zone.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q));
      return matchCategory && matchZone && matchQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'fee-asc') return a.entryFee - b.entryFee;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return b.visitorsPerMonth - a.visitorsPerMonth;
    });
  }, [query, category, zone, sortBy]);

  const handleToggle = (place) => {
    const exists = savedIds.includes(place.id);
    togglePlace(place.id);
    showToast(exists ? `Removed ${place.name} from trip.` : `Saved ${place.name} to your trip planner.`);
  };

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setZone('All');
    setSortBy('popular');
  };

  return (
    <section>
      <div className="section-head">
        <div>
          <h1>Explore Kolkata</h1>
          <p className="muted">
            Search monuments, riverside ghats, sacred temples, and bustling food trails across the city.
          </p>
        </div>
        <span className="tag blue">{filtered.length} of {PLACES.length} places</span>
      </div>

      <div className="card pad">
        <div className="filters">
          <div>
            <label htmlFor="search-places">Search</label>
            <input
              id="search-places"
              type="search"
              placeholder="Search Victoria, bridge, books, chai..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="filter-zone">Zone</label>
            <select id="filter-zone" value={zone} onChange={(e) => setZone(e.target.value)}>
              {ZONES.map((z) => (
                <option key={z} value={z}>{z}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sort-places">Sort by</label>
            <select id="sort-places" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="fee-asc">Lowest Entry Fee</option>
              <option value="name">Name (A–Z)</option>
            </select>
          </div>
        </div>

        <div className="pill-tabs" role="tablist" aria-label="Filter by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={`pill${category === cat ? ' active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card empty" style={{ marginTop: 20 }}>
          <h3>No matching landmarks found</h3>
          <p className="muted">Try clearing one of your filters or searching a broader term.</p>
          <button type="button" className="btn ghost" style={{ marginTop: 12 }} onClick={resetFilters}>
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid">
          {filtered.map((place, index) => {
            const isSaved = savedIds.includes(place.id);
            return (
              <motion.article
                key={place.id}
                className="card spot"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: Math.min(index * 0.04, 0.24) }}
              >
                <Photo place={place} badge={place.category} />
                <div className="body">
                  <div className="row between" style={{ marginTop: 0 }}>
                    <span className="tag blue">{place.zone}</span>
                    <span className="stars">★ {place.rating}</span>
                  </div>
                  <h3>{place.name}</h3>
                  <p className="muted small">{place.summary}</p>
                  <div className="row between small muted">
                    <span>Entry: {place.entryFee === 0 ? 'Free' : `₹${place.entryFee}`}</span>
                    <span>{place.duration}</span>
                  </div>
                  <div className="row between spot-footer">
                    <Link to={`/places/${place.id}`} className="btn sm">
                      View details
                    </Link>
                    <button
                      type="button"
                      className={`btn sm ${isSaved ? 'gold' : 'ghost'}`}
                      onClick={() => handleToggle(place)}
                    >
                      <Icon name="bookmark" size={14} />
                      {isSaved ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
