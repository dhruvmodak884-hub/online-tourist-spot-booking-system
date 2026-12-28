import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Photo } from '../components/Photo';
import { Icon } from '../components/Icons';
import { MONTHS, PLACES } from '../data/places';
import { useTrip } from '../context/TripContext';
import { useToast } from '../context/ToastContext';

export function PlaceDetail() {
  const { id } = useParams();
  const place = PLACES.find((p) => p.id === id);
  const [activeView, setActiveView] = useState(0);
  const { savedIds, togglePlace } = useTrip();
  const { showToast } = useToast();

  useEffect(() => {
    setActiveView(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!place) {
    return (
      <section className="card empty">
        <h1>Landmark not found</h1>
        <p className="muted">The place you are looking for is not in our guide.</p>
        <Link to="/explore" className="btn" style={{ marginTop: 14 }}>
          Back to Explore
        </Link>
      </section>
    );
  }

  const isSaved = savedIds.includes(place.id);
  const maxMonth = Math.max(...place.monthlyTrend);
  const related = PLACES.filter((p) => p.id !== place.id && (p.zone === place.zone || p.category === place.category)).slice(0, 3);

  const handleSave = () => {
    togglePlace(place.id);
    showToast(isSaved ? `Removed ${place.name} from your trip.` : `Added ${place.name} to your trip planner!`);
  };

  return (
    <section>
      <div className="row between wrap no-print" style={{ marginBottom: 14 }}>
        <Link to="/explore" className="btn ghost sm">
          ← Back to Explore
        </Link>
        <button type="button" className="btn ghost sm" onClick={() => window.print()}>
          <Icon name="printer" size={16} />
          Print guide
        </button>
      </div>

      <div className="card pad-lg">
        <div className="split">
          <div>
            <Photo
              place={place}
              big
              badge={place.category}
              label={`${place.name} — ${place.galleryLabels[activeView]}`}
              variant={activeView}
            />
            <div className="thumbs no-print">
              {place.galleryLabels.map((lbl, idx) => (
                <button
                  key={lbl}
                  type="button"
                  className={`thumb${activeView === idx ? ' active' : ''}`}
                  onClick={() => setActiveView(idx)}
                  aria-label={`View ${lbl}`}
                >
                  <Photo place={place} variant={idx} label="" credit="" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="row wrap" style={{ marginTop: 0 }}>
              <span className="tag">{place.category}</span>
              <span className="tag blue">{place.zone}</span>
              <span className="stars">★ {place.rating}</span>
            </div>
            <h1 style={{ marginTop: 12 }}>{place.name}</h1>
            <p>{place.description}</p>

            <div className="meta-list">
              <div className="meta-item">
                <span>Entry Fee</span>
                <strong>{place.entryFee === 0 ? 'Free' : `₹${place.entryFee} / person`}</strong>
              </div>
              <div className="meta-item">
                <span>Ideal Duration</span>
                <strong>{place.duration}</strong>
              </div>
              <div className="meta-item">
                <span>Best Time</span>
                <strong>{place.bestTime}</strong>
              </div>
              <div className="meta-item">
                <span>Nearest Metro</span>
                <strong>{place.nearestMetro}</strong>
              </div>
            </div>

            <p className="small muted">
              <strong>Hours:</strong> {place.hours}
            </p>

            <div className="row wrap" style={{ marginTop: 14 }}>
              {place.highlights.map((item) => (
                <span key={item} className="tag blue">{item}</span>
              ))}
            </div>

            <div className="tip-box">
              <strong>Insider Tip:</strong> {place.tip}
            </div>

            <div className="row wrap no-print">
              <button
                type="button"
                className={`btn ${isSaved ? 'gold' : ''}`}
                onClick={handleSave}
              >
                <Icon name="bookmark" size={16} />
                {isSaved ? 'Saved in Trip Planner' : 'Add to Trip Planner'}
              </button>
              <Link to="/planner" className="btn ghost">
                Book a Guided Tour
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="card pad-lg" style={{ marginTop: 20 }}>
        <h2>Monthly visitor interest (thousands)</h2>
        <p className="muted small">Peak travel typically runs from October (Durga Puja) through February.</p>
        <div className="bars">
          {place.monthlyTrend.map((val, idx) => (
            <div key={MONTHS[idx]} className="bar">
              <span>{MONTHS[idx]}</span>
              <div className="bar-track">
                <i style={{ width: `${Math.round((val / maxMonth) * 100)}%` }} />
              </div>
              <strong>{val}k</strong>
            </div>
          ))}
        </div>
      </div>

      {related.length > 0 && (
        <div style={{ marginTop: 28 }}>
          <h2>Nearby &amp; related stops</h2>
          <div className="grid">
            {related.map((item) => (
              <article key={item.id} className="card spot">
                <Photo place={item} badge={item.zone} />
                <div className="body">
                  <h3>{item.name}</h3>
                  <p className="muted small">{item.summary}</p>
                  <div className="spot-footer">
                    <Link to={`/places/${item.id}`} className="btn ghost sm">
                      Explore stop
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
