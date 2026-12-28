import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { TripProvider } from './context/TripContext';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { Loader } from './components/Loader';
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { PlaceDetail } from './pages/PlaceDetail';
import { TripPlanner } from './pages/TripPlanner';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setReady(true), 250);
    return () => clearTimeout(id);
  }, []);

  if (!ready) {
    return <Loader />;
  }

  return (
    <AuthProvider>
      <TripProvider>
        <ToastProvider>
          <BrowserRouter>
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/places/:id" element={<PlaceDetail />} />
                <Route path="/planner" element={<TripPlanner />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <Toast />
          </BrowserRouter>
        </ToastProvider>
      </TripProvider>
    </AuthProvider>
  );
}
