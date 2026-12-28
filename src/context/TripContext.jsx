import { createContext, useContext, useEffect, useState } from 'react';

const TripContext = createContext(null);
const STORAGE_KEY = 'explore-kolkata-trip';
const BOOKINGS_KEY = 'explore-kolkata-bookings';

const DEFAULT_BOOKINGS = [
  {
    id: 'EK-2041',
    traveler: 'Ananya Sen',
    email: 'ananya@example.com',
    date: '2026-11-18',
    guests: 2,
    packageType: 'Heritage & Riverfront',
    guide: true,
    stops: ['victoria-memorial', 'howrah-bridge', 'princep-ghat'],
    total: 2500,
    status: 'Confirmed',
  },
  {
    id: 'EK-2042',
    traveler: 'Rohan Banerjee',
    email: 'rohan@example.com',
    date: '2026-11-22',
    guests: 4,
    packageType: 'Food & North Kolkata',
    guide: true,
    stops: ['college-street', 'kumartuli', 'park-street'],
    total: 4200,
    status: 'Confirmed',
  },
  {
    id: 'EK-2043',
    traveler: 'Meera Chatterjee',
    email: 'meera@example.com',
    date: '2026-12-03',
    guests: 3,
    packageType: 'Spiritual River Trail',
    guide: false,
    stops: ['dakshineswar', 'belur-math'],
    total: 1800,
    status: 'Pending',
  },
];

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function TripProvider({ children }) {
  const [savedIds, setSavedIds] = useState(() => readJson(STORAGE_KEY, ['victoria-memorial', 'howrah-bridge']));
  const [bookings, setBookings] = useState(() => readJson(BOOKINGS_KEY, DEFAULT_BOOKINGS));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage errors
    }
  }, [bookings]);

  const togglePlace = (id) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const removePlace = (id) => {
    setSavedIds((prev) => prev.filter((item) => item !== id));
  };

  const clearTrip = () => setSavedIds([]);

  const addBooking = (booking) => {
    const record = {
      ...booking,
      id: `EK-${Math.floor(2100 + Math.random() * 8900)}`,
      status: 'Confirmed',
    };
    setBookings((prev) => [record, ...prev]);
    return record;
  };

  const cancelBooking = (id) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <TripContext.Provider
      value={{
        savedIds,
        bookings,
        togglePlace,
        removePlace,
        clearTrip,
        addBooking,
        cancelBooking,
      }}
    >
      {children}
    </TripContext.Provider>
  );
}

export function useTrip() {
  return useContext(TripContext);
}
