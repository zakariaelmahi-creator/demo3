"use client";

import { useMemo, useState } from 'react';
import { AlertCircle, FileText, Settings, Upload } from 'lucide-react';

export default function MaintenancePage() {
  const [logs, setLogs] = useState([
    { id: 1, car: 'Dacia Sandero Stepway', type: 'Vidange', date: '2026-03-01', cost: 1200, status: 'Completed' },
    { id: 2, car: 'Peugeot 208 GT Line', type: 'Changement Plaquettes', date: '2026-03-05', cost: 2500, status: 'Completed' },
    { id: 3, car: 'Renault Clio 5', type: 'Contrôle Technique', date: '2026-03-10', cost: 950, status: 'Pending' },
  ]);

  const [newLog, setNewLog] = useState({ car: '', type: '', date: '', cost: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    if(newLog.car && newLog.type && newLog.date && newLog.cost) {
      setLogs([{ id: Date.now(), ...newLog, status: 'Pending', cost: Number(newLog.cost) }, ...logs]);
      setNewLog({ car: '', type: '', date: '', cost: '' });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Maintenance & Fleet Health</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage all vehicle repairs, scheduled maintenance, and associated costs.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
         <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ background: '#fee2e2', color: '#dc2626', padding: '1rem', borderRadius: '50%' }}>
              <AlertCircle size={28} />
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>Vehicles Requiring Service</p>
              <h3 style={{ fontSize: '1.75rem', color: 'var(--text-main)' }}>2 Alerts</h3>
            </div>
         </div>
         <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ background: '#e0e7ff', color: 'var(--primary-color)', padding: '1rem', borderRadius: '50%' }}>
              <Settings size={28} />
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>Total Maintenance Cost MTD</p>
              <h3 style={{ fontSize: '1.75rem', color: 'var(--text-main)' }}>4,650 MAD</h3>
            </div>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        
        {/* Form */}
        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1.5rem' }}>Log New Maintenance</h2>
          <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
               <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.5rem' }}>Vehicle</label>
               <select className="input-base" value={newLog.car} onChange={e => setNewLog({...newLog, car: e.target.value})}>
                 <option value="">Select a vehicle</option>
                 <option value="Dacia Sandero Essential">Dacia Sandero Essential</option>
                 <option value="Peugeot 208 Active">Peugeot 208 Active</option>
                 <option value="Renault Clio 5 RS Line">Renault Clio 5 RS Line</option>
               </select>
            </div>
            <div>
               <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.5rem' }}>Service Type</label>
               <input type="text" className="input-base" placeholder="e.g. Oil Change, Tires" value={newLog.type} onChange={e => setNewLog({...newLog, type: e.target.value})} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
               <div>
                 <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.5rem' }}>Cost (MAD)</label>
                 <input type="number" className="input-base" value={newLog.cost} onChange={e => setNewLog({...newLog, cost: e.target.value})} />
               </div>
               <div>
                 <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.5rem' }}>Date</label>
                 <input type="date" className="input-base" value={newLog.date} onChange={e => setNewLog({...newLog, date: e.target.value})} />
               </div>
            </div>
            <div style={{ marginTop: '0.5rem', border: '2px dashed var(--border-color)', borderRadius: 'var(--radius-sm)', padding: '1.5rem', textAlign: 'center', cursor: 'pointer' }}>
               <Upload size={24} color="var(--text-secondary)" style={{ margin: '0 auto 0.5rem' }} />
               <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Upload Invoice (Optional)</div>
            </div>
            <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Submit Record</button>
          </form>
        </div>

        {/* Table */}
        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '1.5rem' }}>Maintenance Logs</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
               <thead>
                 <tr style={{ borderBottom: '2px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                    <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Date</th>
                    <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Vehicle</th>
                    <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Service Type</th>
                    <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Cost</th>
                    <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Status</th>
                    <th style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>Doc</th>
                 </tr>
               </thead>
               <tbody>
                  {logs.map(log => (
                    <tr key={log.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                       <td style={{ padding: '1rem 0.5rem', fontSize: '0.9rem' }}>{log.date}</td>
                       <td style={{ padding: '1rem 0.5rem', fontWeight: 500 }}>{log.car}</td>
                       <td style={{ padding: '1rem 0.5rem', fontSize: '0.9rem' }}>{log.type}</td>
                       <td style={{ padding: '1rem 0.5rem', fontWeight: 600 }}>{log.cost} MAD</td>
                       <td style={{ padding: '1rem 0.5rem' }}>
                          <span className={`badge ${log.status === 'Completed' ? 'badge-available' : 'badge-maintenance'}`}>{log.status}</span>
                       </td>
                       <td style={{ padding: '1rem 0.5rem', color: 'var(--primary-color)' }}><FileText size={18} cursor="pointer" /></td>
                    </tr>
                  ))}
               </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
