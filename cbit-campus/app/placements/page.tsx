"use client";
import { TrendingUp, Briefcase, IndianRupee, Users } from 'lucide-react';

export default function PlacementsPage() {
  const stats = [
    { icon: <TrendingUp size={32} />, value: '92%', label: 'Placement Rate' },
    { icon: <Briefcase size={32} />, value: '150+', label: 'Recruiting Companies' },
    { icon: <IndianRupee size={32} />, value: '12 LPA', label: 'Highest Package' },
    { icon: <Users size={32} />, value: '850+', label: 'Students Placed (2025)' },
  ];

  const recruiters = [
    'Infosys', 'TCS', 'Wipro', 'Cognizant', 'HCL', 'Accenture',
    'Capgemini', 'L&T Infotech', 'Mindtree', 'Mphasis', 'IBM', 'Tech Mahindra',
  ];

  const testimonials = [
    { name: 'Adarsh M.', batch: 'CSE 2024', company: 'Infosys', quote: 'CBIT gave me the foundation and confidence to crack my dream company. The placement cell was incredibly supportive!' },
    { name: 'Sneha R.', batch: 'AIML 2024', company: 'TCS Digital', quote: 'The hands-on lab sessions and project-based learning at CBIT directly helped me during my technical interview rounds.' },
    { name: 'Karthik V.', batch: 'ECE 2023', company: 'HCL', quote: 'From campus to corporate, CBIT prepared me for the real world. Grateful for the mentorship of our professors.' },
  ];

  return (
    <div>
      {/* Hero */}
      <section style={{ padding: '120px 0 60px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(255,0,122,0.1), rgba(0,229,255,0.05))' }}>
        <div className="container">
          <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Training & Placements</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Connecting talent with top-tier employers across India.</p>
        </div>
      </section>

      {/* Stats */}
      <section className="section" style={{ marginTop: '-40px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
            {stats.map((s, i) => (
              <div key={i} className="glass-panel" style={{ padding: '32px', textAlign: 'center' }}>
                <div style={{ color: 'var(--primary)', marginBottom: '12px' }}>{s.icon}</div>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '4px' }}>{s.value}</h2>
                <p style={{ color: 'var(--text-muted)' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruiters */}
      <section className="section">
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '48px' }}>Our Top Recruiters</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '16px' }}>
            {recruiters.map((name, i) => (
              <div key={i} className="glass-panel" style={{
                padding: '24px', textAlign: 'center', fontWeight: 700, fontSize: '1rem',
                color: i % 3 === 0 ? 'var(--primary)' : i % 3 === 1 ? 'var(--accent)' : 'white',
                transition: 'all 0.3s', cursor: 'default',
              }}
              onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border-glass)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Salary Package Breakdown */}
      <section className="section" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '48px' }}>Package Highlights (2024-25)</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
            <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', borderTop: '4px solid var(--primary)' }}>
              <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>₹12 LPA</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Highest Package</p>
            </div>
            <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', borderTop: '4px solid var(--accent)' }}>
              <h3 style={{ fontSize: '2.5rem', color: 'var(--accent)' }}>₹5.2 LPA</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Average Package</p>
            </div>
            <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', borderTop: '4px solid white' }}>
              <h3 style={{ fontSize: '2.5rem' }}>₹3.6 LPA</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Minimum Package</p>
            </div>
          </div>
        </div>
      </section>

      {/* Alumni Testimonials */}
      <section className="section">
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '48px' }}>Alumni Success Stories</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px' }}>
            {testimonials.map((t, i) => (
              <div key={i} className="glass-panel" style={{ padding: '32px', borderLeft: `4px solid ${i === 0 ? 'var(--primary)' : i === 1 ? 'var(--accent)' : 'var(--secondary)'}` }}>
                <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', lineHeight: 1.8, marginBottom: '20px' }}>"{t.quote}"</p>
                <h4>{t.name}</h4>
                <p style={{ color: 'var(--primary)', fontSize: '0.85rem' }}>{t.batch} • Placed at {t.company}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
