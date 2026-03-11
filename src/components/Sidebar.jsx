"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Car, CalendarCheck, Wrench, MapPin, Users, Settings } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  const menu = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Vehicles', path: '/fleet', icon: Car },
    { name: 'Reservations', path: '/reservations', icon: CalendarCheck },
    { name: 'GPS Tracking', path: '/map', icon: MapPin },
    { name: 'Maintenance', path: '/maintenance', icon: Wrench },
    { name: 'Customers', path: '/customers', icon: Users },
  ];

  return (
    <aside className="sidebar">
      <div style={{ height: '70px', display: 'flex', alignItems: 'center', padding: '0 1.5rem', fontWeight: 700, fontSize: '1.25rem' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '10px' }}>
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 17L12 22L22 17" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 12L12 17L22 12" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        AUTO PRO
      </div>
      <nav style={{ padding: '1.5rem 0', flex: 1 }}>
        {menu.map((item) => {
          const isActive = pathname === item.path || (pathname.startsWith(item.path) && item.path !== '/');
          const Icon = item.icon;
          return (
            <Link key={item.path} href={item.path} className={`nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={20} />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div style={{ padding: '1.5rem 0', borderTop: '1px solid var(--border-color)' }}>
        <Link href="/settings" className="nav-link">
          <Settings size={20} />
          Settings
        </Link>
      </div>
    </aside>
  );
}
