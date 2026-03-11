"use client";

import { useState } from 'react';
import { Wrapper, Status } from '@googlemaps/react-wrapper';
import { MapPin, AlertTriangle, Navigation, Clock } from 'lucide-react';

const mockFleetLocations = [
  { id: 1, lat: 34.6814, lng: -1.9086, brand: 'Dacia', model: 'Sandero Stepway', status: 'available', route: 'Oujda Centre' },
  { id: 2, lat: 34.6850, lng: -1.8900, brand: 'Dacia', model: 'Sandero Essential', status: 'rented', route: 'Heading to Berkane' },
  { id: 3, lat: 34.6700, lng: -1.9100, brand: 'Dacia', model: 'Sandero Comfort', status: 'available', route: 'Oujda Agence' },
  { id: 4, lat: 34.6900, lng: -1.9200, brand: 'Peugeot', model: '208 GT Line', status: 'rented', route: 'Heading to Nador' },
  { id: 5, lat: 34.6830, lng: -1.9150, brand: 'Peugeot', model: '208 Active', status: 'maintenance', route: 'Garage Al Qods' },
  { id: 6, lat: 34.7800, lng: -1.9300, brand: 'Renault', model: 'Clio 5 RS Line', status: 'rented', route: 'Oujda Angad Airport' }
];

const MapComponent = () => {
  // A simple placeholder for Google Map iframe as API key is required for react-wrapper rendering
  return (
    <div style={{ width: '100%', height: '100%', background: '#f8fafc', position: 'relative' }}>
      <iframe
        width="100%"
        height="100%"
        frameBorder="0"
        style={{ border: 0 }}
        src={`https://www.google.com/maps/embed/v1/place?q=Oujda+Morocco&key=YOUR_API_KEY_PLACEHOLDER`}
        allowFullScreen
      ></iframe>
      {/* Absolute overlay data to demonstrate "carte interactive" */}
      <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10, display: 'flex', flexDirection: 'column', gap: '1rem', width: '320px' }}>
        <div className="card" style={{ padding: '1rem', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Navigation size={18} /> Live Fleet Feed
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {mockFleetLocations.map(loc => (
               <div key={loc.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ 
                    width: 12, height: 12, borderRadius: '50%',
                    background: loc.status === 'available' ? 'var(--status-available)' : loc.status === 'rented' ? 'var(--status-rented)' : 'var(--status-maintenance)'
                  }} />
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{loc.brand} {loc.model}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{loc.route}</div>
                  </div>
               </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function GPSMapPage() {
  return (
    <div style={{ height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 600 }}>GPS Tracking & Logistics</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Real-time location, geofencing alerts, and analytics.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div className="card" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--border-color)' }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--status-available)' }} /> Available (24)
          </div>
          <div className="card" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--border-color)' }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--status-rented)' }} /> Rented (18)
          </div>
          <div className="card" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--border-color)' }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--status-maintenance)' }} /> Maintenance (6)
          </div>
        </div>
      </div>
      
      <div className="card" style={{ flex: 1, padding: 0, overflow: 'hidden' }}>
        <MapComponent />
      </div>
    </div>
  );
}
