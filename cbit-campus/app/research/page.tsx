"use client";
import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';

export default function ResearchPage() {
  const [papers, setPapers] = useState<any[]>([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetch('http://localhost:5000/api/research').then(r => r.json()).then(setPapers).catch(() => {});
  }, []);

  const departments = ['All', ...Array.from(new Set(papers.map(p => p.department)))];
  const filtered = filter === 'All' ? papers : papers.filter(p => p.department === filter);

  return (
    <div>
      <section style={{ padding: '120px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>
            <BookOpen size={40} style={{ verticalAlign: 'middle', marginRight: '12px' }} />
            Research & Publications
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Faculty research papers, patents, and funded projects.</p>
        </div>
      </section>

      <section>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '48px', flexWrap: 'wrap' }}>
          {departments.map(d => (
            <button key={d} onClick={() => setFilter(d)} style={{
              padding: '10px 24px', borderRadius: '24px', fontWeight: 600, fontSize: '0.9rem',
              background: filter === d ? 'linear-gradient(45deg, var(--secondary), var(--primary))' : 'rgba(255,255,255,0.05)',
              color: 'white', border: filter === d ? 'none' : '1px solid var(--border-glass)', cursor: 'pointer',
            }}>{d}</button>
          ))}
        </div>
      </section>

      <section style={{ paddingBottom: '100px' }}>
        <div className="container">
          {filtered.length === 0 ? (
            <div className="glass-panel" style={{ padding: '48px', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)' }}>No research data loaded. Seed demo data first.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {filtered.map((p, i) => (
                <div key={p.id} className="glass-panel" style={{ padding: '32px', borderLeft: `4px solid ${i % 2 === 0 ? 'var(--primary)' : 'var(--accent)'}`, transition: 'all 0.3s' }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateX(6px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'translateX(0)'}
                >
                  <h3 style={{ marginBottom: '8px' }}>{p.title}</h3>
                  <p style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '8px' }}>{p.authors}</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '12px' }}>{p.abstract}</p>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <span style={{ background: 'rgba(0,229,255,0.1)', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', color: 'var(--primary)' }}>{p.journal}</span>
                    <span style={{ background: 'rgba(255,255,255,0.08)', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem' }}>{p.year}</span>
                    <span style={{ background: 'rgba(255,0,122,0.1)', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', color: 'var(--accent)' }}>{p.department}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
