import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';

export function Globe() {
  const canvasRef = useRef(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq) {
      setReduced(mq.matches);
      const onChange = (e) => setReduced(e.matches);
      mq.addEventListener?.('change', onChange);
      return () => mq.removeEventListener?.('change', onChange);
    }
  }, []);

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 280;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 112;

    let lonOffset = -1.54; // Centers near Kolkata (88.36°E)
    const kolkataLat = (22.57 * Math.PI) / 180;
    const kolkataLon = (88.36 * Math.PI) / 180;
    let dragging = false;
    let lastX = 0;
    let rafId = 0;

    const toRad = (deg) => (deg * Math.PI) / 180;

    const project = (lat, lon, rot) => {
      const x = radius * Math.cos(lat) * Math.sin(lon + rot);
      const y = -radius * Math.sin(lat);
      const z = radius * Math.cos(lat) * Math.cos(lon + rot);
      return { x: cx + x, y: cy + y, z };
    };

    // Subtle procedural star/city dots distributed on sphere
    const dots = [];
    for (let i = 0; i < 65; i += 1) {
      const lat = toRad(-65 + ((i * 37) % 130));
      const lon = toRad(((i * 73) % 360) - 180);
      dots.push({ lat, lon });
    }

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      // Outer atmospheric glow
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.78, cx, cy, radius * 1.24);
      halo.addColorStop(0, 'rgba(31, 111, 235, 0.35)');
      halo.addColorStop(1, 'rgba(10, 28, 61, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // Sphere body
      const sphere = ctx.createRadialGradient(cx - 34, cy - 38, 12, cx, cy, radius);
      sphere.addColorStop(0, '#4da3ff');
      sphere.addColorStop(0.55, '#1b4f9c');
      sphere.addColorStop(1, '#081b3d');
      ctx.fillStyle = sphere;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Clip graticules inside sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1;

      // Latitude lines
      for (let latDeg = -60; latDeg <= 60; latDeg += 30) {
        ctx.beginPath();
        const lat = toRad(latDeg);
        let started = false;
        for (let lonDeg = -180; lonDeg <= 180; lonDeg += 6) {
          const p = project(lat, toRad(lonDeg), lonOffset);
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Longitude meridians
      for (let lonDeg = 0; lonDeg < 360; lonDeg += 30) {
        ctx.beginPath();
        const lon = toRad(lonDeg);
        let started = false;
        for (let latDeg = -90; latDeg <= 90; latDeg += 6) {
          const p = project(toRad(latDeg), lon, lonOffset);
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Light nodes
      for (const dot of dots) {
        const p = project(dot.lat, dot.lon, lonOffset);
        if (p.z > 0) {
          const alpha = 0.25 + (p.z / radius) * 0.5;
          ctx.fillStyle = `rgba(212, 160, 23, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Kolkata beacon pin (22.57°N, 88.36°E)
      const kol = project(kolkataLat, kolkataLon, lonOffset);
      if (kol.z > 0) {
        const pulse = (Math.sin(Date.now() * 0.005) + 1) * 0.5;
        ctx.strokeStyle = `rgba(212, 160, 23, ${0.4 + pulse * 0.5})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(kol.x, kol.y, 6 + pulse * 10, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#d4a017';
        ctx.beginPath();
        ctx.arc(kol.x, kol.y, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = 'bold 11px Segoe UI, system-ui, sans-serif';
        ctx.fillStyle = '#fff';
        ctx.fillText('Kolkata', kol.x + 10, kol.y + 4);
      }

      ctx.restore();

      // Subtle rim stroke
      ctx.strokeStyle = 'rgba(212, 160, 23, 0.35)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      if (!dragging) {
        lonOffset += 0.0038;
      }
      rafId = requestAnimationFrame(draw);
    };

    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      lonOffset += dx * 0.01;
    };
    const onUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
    };
  }, [reduced]);

  if (reduced) {
    return (
      <div className="globe">
        <div className="static-globe" aria-label="Kolkata location globe">
          <Icon name="globe" size={96} />
        </div>
        <span className="globe-caption">22.57° N, 88.36° E • Kolkata, West Bengal</span>
      </div>
    );
  }

  return (
    <div className="globe">
      <canvas ref={canvasRef} aria-label="Interactive rotating globe highlighting Kolkata" />
      <span className="globe-caption">Drag to spin • 22.57° N, 88.36° E</span>
    </div>
  );
}
