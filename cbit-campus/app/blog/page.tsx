"use client";
import { Newspaper } from 'lucide-react';

const blogPosts = [
  { title: 'CBIT Students Win Smart India Hackathon 2025', date: 'March 28, 2026', category: 'Achievement', excerpt: 'A team of 6 CSE students from CBIT won the national-level Smart India Hackathon, showcasing an AI-powered agricultural monitoring solution that impressed judges from ISRO and DRDO.' },
  { title: 'New AI & Machine Learning Lab Inaugurated', date: 'March 15, 2026', category: 'Campus', excerpt: 'CBIT inaugurated a state-of-the-art AIML Lab equipped with NVIDIA GPUs and high-performance computing clusters, empowering students to train deep learning models on campus.' },
  { title: 'MoU Signed with Infosys for Industry Training', date: 'February 20, 2026', category: 'Partnership', excerpt: 'CBIT has partnered with Infosys to provide bridge courses and internship programs to final-year engineering students, bridging the gap between academics and industry.' },
  { title: 'Annual Sports Day Highlights', date: 'February 10, 2026', category: 'Sports', excerpt: 'CBIT hosted its Annual Sports Day featuring inter-departmental competitions in cricket, volleyball, athletics, and chess. The Mechanical Engineering department took the overall championship.' },
  { title: 'Research Paper Published in IEEE by AIML Faculty', date: 'January 25, 2026', category: 'Research', excerpt: 'Dr. Venkatesh B. from the AIML department published a groundbreaking paper on transformer-based models for regional language NLP in the IEEE International Conference.' },
];

export default function BlogPage() {
  return (
    <div>
      <section style={{ padding: '120px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>
            <Newspaper size={40} style={{ verticalAlign: 'middle', marginRight: '12px' }} />
            Campus News & Blog
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Stay updated with the latest from CBIT Kolar.</p>
        </div>
      </section>

      <section style={{ paddingBottom: '100px' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {blogPosts.map((post, i) => (
              <div key={i} className="glass-panel" style={{
                padding: '32px', display: 'grid', gridTemplateColumns: '1fr auto', gap: '24px', alignItems: 'start',
                transition: 'all 0.3s', cursor: 'pointer',
              }}
              onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.transform = 'translateX(8px)'; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border-glass)'; e.currentTarget.style.transform = 'translateX(0)'; }}
              >
                <div>
                  <span style={{ background: 'rgba(0,229,255,0.1)', color: 'var(--primary)', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 600 }}>{post.category}</span>
                  <h2 style={{ fontSize: '1.5rem', marginTop: '12px', marginBottom: '8px' }}>{post.title}</h2>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{post.excerpt}</p>
                </div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>{post.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
