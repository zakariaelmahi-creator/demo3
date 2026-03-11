"use client";

import { useMemo, useState } from 'react';
import { Heart, Star, Navigation } from 'lucide-react';

const mockFleet = [
  { id: 1, brand: 'Dacia', model: 'Sandero Stepway', engine: '1.0 TCe 90 (90 hp, FWD)', price: 15.00, rating: 4.5, reviews: 124, dist: '150m', time: '5 min', img: 'https://images.unsplash.com/photo-1621285816921-26c715978ac9?w=600&q=80', liked: false },
  { id: 2, brand: 'Dacia', model: 'Sandero Essential', engine: 'SCe 65 (65 hp, FWD)', price: 12.50, rating: 4.2, reviews: 89, dist: '200m', time: '6 min', img: 'https://images.unsplash.com/photo-1596758417772-91114b76eeb0?w=600&q=80', liked: true },
  { id: 3, brand: 'Dacia', model: 'Sandero Comfort', engine: '1.0 TCe 100 Bi-Fuel', price: 14.00, rating: 4.6, reviews: 201, dist: '80m', time: '3 min', img: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=600&q=80', liked: false },
  { id: 4, brand: 'Peugeot', model: '208 GT Line', engine: 'PureTech 130 S&S EAT8', price: 22.00, rating: 4.8, reviews: 310, dist: '250m', time: '9 min', img: 'https://images.unsplash.com/photo-1603513492128-ba7fb6d3d7de?w=600&q=80', liked: true },
  { id: 5, brand: 'Peugeot', model: '208 Active', engine: '1.2 PureTech 75', price: 18.50, rating: 4.4, reviews: 145, dist: '100m', time: '4 min', img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&q=80', liked: false },
  { id: 6, brand: 'Renault', model: 'Clio 5 RS Line', engine: 'E-Tech Hybrid 145', price: 24.50, rating: 4.9, reviews: 502, dist: '50m', time: '2 min', img: 'https://images.unsplash.com/photo-1616428620712-4fb32bc3c575?w=600&q=80', liked: false },
];

export default function FleetPage() {
  const [activeRentalType, setActiveRentalType] = useState('Per hour');
  
  return (
    <div style={{ display: 'flex', gap: '2rem' }}>
      
      {/* Left Sidebar Filter (Replicating image design) */}
      <aside style={{ width: '300px', flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Filter by</h2>
          <button style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Reset all ×</button>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.05em', marginBottom: '1rem' }}>RENTAL TYPE</p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['Any', 'Per day', 'Per hour'].map(t => (
              <button 
                key={t}
                onClick={() => setActiveRentalType(t)}
                style={{ 
                  flex: 1, 
                  padding: '0.5rem', 
                  fontSize: '0.85rem', 
                  borderRadius: 'var(--radius-sm)', 
                  border: `1px solid ${activeRentalType === t ? 'var(--primary-color)' : 'var(--border-color)'}`,
                  background: activeRentalType === t ? 'var(--surface-white)' : 'var(--bg-color)',
                  fontWeight: activeRentalType === t ? 600 : 400
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)' }}>AVAILABLE NOW ONLY</span>
          <div style={{ width: 44, height: 24, background: 'var(--border-color)', borderRadius: '99px', position: 'relative', cursor: 'pointer' }}>
            <div style={{ width: 20, height: 20, background: 'white', borderRadius: '50%', position: 'absolute', top: 2, left: 2, boxShadow: 'var(--shadow-sm)' }}></div>
          </div>
        </div>

        <div style={{ marginBottom: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
             <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>PRICE RANGE / HOUR</p>
             <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>^</span>
          </div>
          {/* Mock Histogram */}
          <div style={{ display: 'flex', alignItems: 'flex-end', height: 60, gap: '2px', marginBottom: '1rem' }}>
            {[2,3,4,8,12,14,18,22,24,20,18,14,10,12,18,24,28,30,22,14,10,8,6,7,5,4,2,2].map((h, i) => (
               <div key={i} style={{ flex: 1, height: `${h * 2}px`, background: i > 5 && i < 22 ? 'var(--primary-color)' : 'var(--border-color)', borderRadius: '2px 2px 0 0' }}></div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <div className="input-base" style={{ flex: 1, display: 'flex', justifyContent: 'space-between', background: 'var(--bg-color)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', alignSelf: 'center' }}>FROM</span>
              <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>190 MAD</span>
            </div>
            <div className="input-base" style={{ flex: 1, display: 'flex', justifyContent: 'space-between', background: 'var(--bg-color)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', alignSelf: 'center' }}>TO</span>
              <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>985 MAD</span>
            </div>
          </div>
        </div>

        {['CAR BRAND', 'CAR MODEL & YEAR'].map(filter => (
          <div key={filter} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 0', borderTop: '1px solid var(--border-color)' }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>{filter}</p>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>v</span>
          </div>
        ))}

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
             <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>BODY TYPE</p>
             <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>^</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {[
              { l: 'Sedan', c: true }, { l: 'Wagon', c: false },
              { l: 'Coupe', c: true }, { l: 'Hatchback', c: true },
              { l: 'Pickup', c: false }, { l: 'Sport coupe', c: false },
              { l: 'Crossover', c: true }, { l: 'Van', c: true }
            ].map((bt, i) => (
              <label key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={bt.c} readOnly style={{ accentColor: 'var(--primary-color)' }} />
                <span>{bt.l}</span>
              </label>
            ))}
          </div>
        </div>

      </aside>

      {/* Main Grid View */}
      <div style={{ flex: 1 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 500, marginBottom: '2rem' }}>48 vehicles to rent</h1>

        <div className="grid-cars">
          {mockFleet.map(car => (
            <div key={car.id} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '1.25rem', paddingBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 500 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Navigation size={14} /> 
                    {car.dist} <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>({car.time})</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Star size={14} fill="#facc15" color="#facc15" /> 
                    {car.rating.toFixed(1)} <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>({car.reviews})</span>
                  </div>
                </div>
                <Heart size={20} fill={car.liked ? '#ef4444' : 'none'} color={car.liked ? '#ef4444' : 'var(--text-secondary)'} />
              </div>

              <div style={{ height: '220px', width: '100%', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={car.img} alt={`${car.brand} ${car.model}`} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>

              <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-color)', marginTop: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem' }}>{car.brand} {car.model}</h3>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 600 }}>{car.price.toFixed(0)} MAD</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}> / day</span>
                  </div>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{car.engine}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
