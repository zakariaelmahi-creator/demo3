"use client";

import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CreditCard, Car, CheckCircle, Navigation } from 'lucide-react';

const KPICard = ({ title, value, label, icon: Icon, color, bg }) => (
  <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', borderLeft: `4px solid ${color}` }}>
    <div style={{ background: bg, color: color, padding: '1rem', borderRadius: '50%' }}>
      <Icon size={28} />
    </div>
    <div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>{title}</p>
      <h3 style={{ fontSize: '1.75rem', color: 'var(--text-main)' }}>{value}</h3>
      {label && <span style={{ fontSize: '0.8rem', color: 'var(--status-available)', fontWeight: 600 }}>{label}</span>}
    </div>
  </div>
);

export default function Dashboard() {
  const revenueData = [
    { name: 'Oct', revenue: 14000 },
    { name: 'Nov', revenue: 18000 },
    { name: 'Dec', revenue: 25000 },
    { name: 'Jan', revenue: 22000 },
    { name: 'Feb', revenue: 19500 },
    { name: 'Mar', revenue: 28000 },
  ];

  const recentActivity = [
    { id: 1, action: "New reservation", client: "Alice Smith", car: "Dacia Sandero Essential", amount: "450 MAD", time: "10 mins ago" },
    { id: 2, action: "Check-in completed", client: "John Doe", car: "Peugeot 208 GT Line", amount: "-", time: "45 mins ago" },
    { id: 3, action: "Maintenance Alert", client: "System", car: "Renault Clio 5", amount: "-", time: "2 hours ago", urgent: true },
    { id: 4, action: "Payment received", client: "Emma Watson", car: "Dacia Sandero Stepway", amount: "1500 MAD", time: "3 hours ago" },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Overview Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome back! Here&apos;s what&apos;s happening today.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <select className="input-base" style={{ width: '150px' }}>
            <option>Today</option>
            <option>This Week</option>
            <option>This Month</option>
          </select>
          <button className="btn-primary">Generate Report</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        <KPICard title="Monthly Revenue" value="280,000 MAD" label="+15% from last month" icon={CreditCard} color="#3b82f6" bg="#dbeafe" />
        <KPICard title="Fleet Occupancy" value="78%" label="Optimal" icon={CheckCircle} color="#10b981" bg="#d1fae5" />
        <KPICard title="Active Rentals" value="48" icon={Car} color="#f59e0b" bg="#fef3c7" />
        <KPICard title="In Maintenance" value="6" label="2 Critical" icon={Navigation} color="#ef4444" bg="#fee2e2" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <div className="card">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: 600 }}>Revenue Overview</h2>
          <div style={{ height: 350 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 13 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 13 }} tickFormatter={(val) => `${val/1000}k MAD`} />
                <Tooltip 
                  cursor={{ fill: 'var(--bg-color)' }}
                  contentStyle={{ borderRadius: 'var(--radius-sm)', border: 'none', boxShadow: 'var(--shadow-md)' }}
                />
                <Bar dataKey="revenue" fill="var(--primary-color)" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: 600 }}>Recent Activity</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
            {recentActivity.map((activity) => (
              <div key={activity.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                <div>
                  <div style={{ fontWeight: 600, color: activity.urgent ? 'var(--status-maintenance)' : 'var(--text-main)' }}>
                    {activity.action}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.1rem' }}>
                    {activity.client} • {activity.car}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 600 }}>{activity.amount}</div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{activity.time}</span>
                </div>
              </div>
            ))}
            <button className="btn-outline" style={{ marginTop: 'auto', width: '100%', border: 'none', borderTop: '1px solid var(--border-color)' }}>
              View All Activity
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
