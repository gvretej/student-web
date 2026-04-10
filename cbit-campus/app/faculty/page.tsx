"use client";
import { useEffect, useState } from 'react';
import { Mail, BookOpen } from 'lucide-react';

export default function FacultyPage() {
  const [faculty, setFaculty] = useState<any[]>([]);
  const [filter, setFilter] = useState('All');
  const departments = ['All', 'CSE', 'AIML', 'IT', 'ECE', 'MECH', 'CIVIL'];

  useEffect(() => {
    fetch('http://localhost:5000/api/faculty')
      .then(r => r.json())
      .then(setFaculty)
      .catch(() => {});
  }, []);

  const filtered = filter === 'All' ? faculty : faculty.filter(f => f.department === filter);

  return (
    <div>
      <section style={{ padding: '120px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Faculty Directory</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Meet the brilliant minds guiding our students.</p>
        </div>
      </section>

      <section>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '48px', flexWrap: 'wrap' }}>
          {departments.map(d => (
            <button key={d} onClick={() => setFilter(d)} style={{
              padding: '10px 24px', borderRadius: '24px', fontWeight: 600, fontSize: '0.9rem',
              background: filter === d ? 'linear-gradient(45deg, var(--secondary), var(--primary))' : 'rgba(255,255,255,0.05)',
              color: 'white', border: filter === d ? 'none' : '1px solid var(--border-glass)',
              cursor: 'pointer', transition: 'all 0.3s',
            }}>{d}</button>
          ))}
        </div>
      </section>

      <section style={{ paddingBottom: '100px' }}>
        <div className="container">
          {filtered.length === 0 ? (
            <div className="glass-panel" style={{ padding: '48px', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                No faculty data loaded yet. <a href="http://localhost:5000/api/seed" style={{ color: 'var(--primary)' }}>Click here to seed demo data first</a>, then refresh this page.
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {filtered.map((f, i) => (
                <div key={f.id} className="glass-panel" style={{ padding: '32px', transition: 'all 0.3s' }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border-glass)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <div style={{
                    width: 72, height: 72, borderRadius: '50%', marginBottom: '16px',
                    background: `linear-gradient(135deg, ${i % 2 === 0 ? 'var(--primary)' : 'var(--accent)'}, var(--secondary))`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.5rem', fontWeight: 800, color: 'white'
                  }}>{f.name.charAt(0)}</div>
                  <h3 style={{ marginBottom: '4px' }}>{f.name}</h3>
                  <p style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '8px' }}>{f.designation}</p>
                  <span style={{ background: 'rgba(255,255,255,0.08)', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem' }}>{f.department}</span>
                  {f.specialization && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      <BookOpen size={16} /> {f.specialization}
                    </div>
                  )}
                  {f.email && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      <Mail size={14} /> {f.email}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
