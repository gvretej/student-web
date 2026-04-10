"use client";
import { GraduationCap, MapPin, Briefcase } from 'lucide-react';

const alumni = [
  { name: 'Adarsh M.', batch: '2024', dept: 'CSE', company: 'Infosys', location: 'Bengaluru', story: 'Started as a fresher and now leading a team of 12 developers working on enterprise cloud solutions.' },
  { name: 'Sneha R.', batch: '2024', dept: 'AIML', company: 'TCS Digital', location: 'Hyderabad', story: 'Working on cutting-edge NLP projects for Indian language translation services across TCS platforms.' },
  { name: 'Karthik V.', batch: '2023', dept: 'ECE', company: 'HCL Technologies', location: 'Chennai', story: 'Designing next-generation IoT embedded systems for smart city infrastructure projects.' },
  { name: 'Priya S.', batch: '2022', dept: 'IT', company: 'Wipro', location: 'Pune', story: 'Full-stack developer contributing to digital transformation projects for Fortune 500 clients.' },
  { name: 'Rahul K.', batch: '2021', dept: 'MECH', company: 'L&T', location: 'Mumbai', story: 'Project engineer managing heavy infrastructure construction across southern India.' },
  { name: 'Divya N.', batch: '2023', dept: 'CIVIL', company: 'Self-Employed', location: 'Kolar', story: 'Founded a sustainable construction startup focusing on eco-friendly building materials in rural Karnataka.' },
];

export default function AlumniPage() {
  return (
    <div>
      <section style={{ padding: '120px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>
            <GraduationCap size={40} style={{ verticalAlign: 'middle', marginRight: '12px' }} />
            Alumni Network
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Our graduates are making waves across the industry.</p>
        </div>
      </section>

      <section style={{ paddingBottom: '100px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
            {alumni.map((a, i) => (
              <div key={i} className="glass-panel" style={{ padding: '32px', borderLeft: `4px solid ${i % 3 === 0 ? 'var(--primary)' : i % 3 === 1 ? 'var(--accent)' : 'var(--secondary)'}`, transition: 'all 0.3s' }}
                onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: '50%',
                    background: `linear-gradient(135deg, ${i % 2 === 0 ? 'var(--primary)' : 'var(--accent)'}, var(--secondary))`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.2rem', fontWeight: 800, color: 'white'
                  }}>{a.name.charAt(0)}</div>
                  <div>
                    <h3 style={{ marginBottom: '2px' }}>{a.name}</h3>
                    <span style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600 }}>{a.dept} • Batch {a.batch}</span>
                  </div>
                </div>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '16px' }}>{a.story}</p>
                <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Briefcase size={14} color="var(--primary)" /> {a.company}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={14} color="var(--accent)" /> {a.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
