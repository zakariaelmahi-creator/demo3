"use client";

import { useState } from 'react';
import { Calendar, CreditCard, Send, Check } from 'lucide-react';

export default function ReservationsPage() {
  const [step, setStep] = useState(1);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Reserveration Management</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Agent portal for managing and completing client bookings.</p>
      </div>

      <div style={{ display: 'flex', background: 'white', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)' }}>
        {['Select Vehicle', 'Client details', 'Payment & SMS'].map((phase, i) => (
          <div key={i} style={{ flex: 1, padding: '1rem 1.5rem', borderRight: i < 2 ? '1px solid var(--border-color)' : 'none', color: step >= i+1 ? 'var(--primary-color)' : 'var(--text-secondary)', fontWeight: step >= i+1 ? 600 : 400, display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: 24, height: 24, borderRadius: '50%', border: `2px solid ${step >= i+1 ? 'var(--primary-color)' : 'var(--text-secondary)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>
              {step > i+1 ? <Check size={14} /> : i+1}
            </div>
            {phase}
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: '2rem' }}>
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>1. Travel Dates & Car</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>Pickup Date</label>
                <input type="datetime-local" className="input-base" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>Return Date</label>
                <input type="datetime-local" className="input-base" />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>Assign Vehicle</label>
              <select className="input-base">
                <option>Dacia Sandero Stepway (150 MAD / hr)</option>
                <option>Peugeot 208 GT Line (220 MAD / hr)</option>
                <option>Renault Clio 5 RS Line (245 MAD / hr)</option>
              </select>
            </div>
            <button className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: '1rem' }} onClick={() => setStep(2)}>Continue to Details</button>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>2. Client Details</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>Full Name</label>
                <input type="text" placeholder="John Doe" className="input-base" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>Phone (for Twilio SMS verification)</label>
                <input type="tel" placeholder="+1..." className="input-base" />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>Email Address</label>
                <input type="email" placeholder="john@example.com" className="input-base" />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button className="btn-outline" onClick={() => setStep(1)}>Back</button>
              <button className="btn-primary" onClick={() => setStep(3)}>Proceed to Payment</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>3. Secure Stripe Payment & Confirmation</h2>
            
            <div style={{ background: 'var(--bg-color)', padding: '1.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Total Amount Due</div>
                <div className="stat-value">12,500 MAD</div>
              </div>
              <CreditCard size={48} color="var(--primary-color)" opacity={0.2} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>Card Details (Stripe Element Placeholder)</label>
                <div className="input-base" style={{ background: '#f8fafc', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CreditCard size={18} /> **** **** **** 4242 &nbsp;&nbsp; 12/24 &nbsp;&nbsp; CVC: 123
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <button className="btn-outline" onClick={() => setStep(2)}>Back</button>
              <button className="btn-primary" onClick={() => { alert('Payment via Stripe initialized. Twilio SMS sent! Reservation confirmed.'); setStep(1); }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Send size={18} /> Process Payment & Send SMS
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
