import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe } from '../components/Globe';
import { Icon } from '../components/Icons';
import { Photo } from '../components/Photo';
import { PLACES, QUICK_FEATURES } from '../data/places';
import { useTrip } from '../context/TripContext';
import { useToast } from '../context/ToastContext';

export function Home() {
  const { savedIds, togglePlace } = useTrip();
  const { showToast } = useToast();
  const featured = PLACES.slice(0, 3);
  const heroBgPlace = PLACES[0];

  const handleSave = (place) => {
    const exists = savedIds.includes(place.id);
    togglePlace(place.id);
    showToast(exists ? `Removed ${place.name} from your trip.` : `Added ${place.name} to your trip planner!`);
  };

  return (
    <>
      <section className="hero">
        <div className="hero-bg">
          <Photo place={heroBgPlace} label="" credit="" />
        </div>

        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="hero-eyebrow">
              <Icon name="pin" size={14} />
              City of Joy • West Bengal, India
            </div>
            <h1>
              Discover the soul of <span>Kolkata</span>
            </h1>
            <p className="hero-lead">
              Wander beneath grand marble domes, drift along the Hooghly at sunset,
              savor heritage cafés on College Street, and craft your perfect itinerary.
            </p>
            <div className="row wrap">
              <Link to="/explore" className="btn gold">
                Explore Landmarks
              </Link>
              <Link to="/planner" className="btn outline-light">
                Plan Your Trip
              </Link>
            </div>

            <div className="hero-metrics">
              <div>
                <strong>12+</strong>
                <span>Curated landmarks</span>
              </div>
              <div>
                <strong>1.6M</strong>
                <span>Monthly visitors</span>
              </div>
              <div>
                <strong>5</strong>
                <span>Cultural zones</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Globe />
            <div className="float" style={{ justifyContent: 'center' }}>
              <div className="float-item">
                <Icon name="tram" size={26} />
                <span>Heritage Trams</span>
              </div>
              <div className="float-item">
                <Icon name="bridge" size={26} />
                <span>Hooghly Ghats</span>
              </div>
              <div className="float-item">
                <Icon name="coffee" size={26} />
                <span>Adda &amp; Chai</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section>
        <div className="section-head">
          <div>
            <h2>Start exploring</h2>
            <p className="muted">Everything you need to plan an unforgettable Kolkata getaway.</p>
          </div>
        </div>
        <div className="grid grid-4">
          {QUICK_FEATURES.map((item) => (
            <Link key={item.to} to={item.to} className="card feature">
              <div className="feature-icon">
                <Icon name={item.icon} size={26} />
              </div>
              <h3>{item.title}</h3>
              <p className="muted small">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <div>
            <h2>Featured landmarks</h2>
            <p className="muted">Handpicked icons for first-time visitors and returning explorers.</p>
          </div>
          <Link to="/explore" className="btn ghost sm">
            View all 12 places
          </Link>
        </div>
        <div className="grid">
          {featured.map((place, index) => {
            const isSaved = savedIds.includes(place.id);
            return (
              <motion.article
                key={place.id}
                className="card spot"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
              >
                <Photo place={place} badge={place.category} />
                <div className="body">
                  <div className="row between" style={{ marginTop: 0 }}>
                    <span className="tag blue">{place.zone}</span>
                    <span className="stars">★ {place.rating}</span>
                  </div>
                  <h3>{place.name}</h3>
                  <p className="muted small">{place.summary}</p>
                  <div className="row between spot-footer">
                    <Link to={`/places/${place.id}`} className="btn sm">
                      Details
                    </Link>
                    <button
                      type="button"
                      className={`btn sm ${isSaved ? 'gold' : 'ghost'}`}
                      onClick={() => handleSave(place)}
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
      </section>

      <section>
        <div className="banner">
          <div>
            <h2>Ready to map out your weekend?</h2>
            <p>
              Save your favorite stops, pick a travel date, optionally add a certified local
              historian, and print a clean itinerary sheet before you head out.
            </p>
          </div>
          <div className="row wrap" style={{ marginTop: 0 }}>
            <Link to="/planner" className="btn gold">
              Open Trip Planner
            </Link>
            <Link to="/dashboard" className="btn outline-light">
              View City Stats
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
