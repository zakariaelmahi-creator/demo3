"use client";

import { Search, Bell } from 'lucide-react';

export default function Topbar() {
  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-color)', borderRadius: 'var(--radius-sm)', padding: '0.4rem 0.8rem', width: '300px' }}>
        <Search size={18} color="var(--text-secondary)" style={{ marginRight: '10px' }} />
        <input 
          type="text" 
          placeholder="Search vehicles, reservations..." 
          style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '0.9rem' }}
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <button style={{ position: 'relative', color: 'var(--text-main)' }}>
          <Bell size={20} />
          <span style={{ position: 'absolute', top: -2, right: -2, background: 'var(--accent-color)', width: 8, height: 8, borderRadius: '50%' }}></span>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Super Admin</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Oujda, Maroc</div>
          </div>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
            SA
          </div>
        </div>
      </div>
    </header>
  );
}
