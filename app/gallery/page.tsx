"use client";
import { useState } from 'react';
import { Camera } from 'lucide-react';

const galleryItems = [
  { src: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80', category: 'Campus', caption: 'Main Academic Block' },
  { src: 'https://images.unsplash.com/photo-1523050854058-8df90110c476?w=600&q=80', category: 'Labs', caption: 'Computer Science Lab' },
  { src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80', category: 'Events', caption: 'Annual Tech Fest 2025' },
  { src: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600&q=80', category: 'Cultural', caption: 'SWARAAG Cultural Night' },
  { src: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80', category: 'Campus', caption: 'Campus Aerial View' },
  { src: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80', category: 'Labs', caption: 'Electronics Workshop Lab' },
  { src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80', category: 'Events', caption: 'Guest Lecture Series' },
  { src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80', category: 'Campus', caption: 'Library Reading Hall' },
  { src: 'https://images.unsplash.com/photo-1559223607-a43c990c692c?w=600&q=80', category: 'Cultural', caption: 'Dance Competition Finals' },
  { src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80', category: 'Events', caption: 'Placement Workshop' },
  { src: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80', category: 'Campus', caption: 'Campus Garden Area' },
  { src: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&q=80', category: 'Labs', caption: 'Mechanical Workshop' },
];

const categories = ['All', 'Campus', 'Labs', 'Events', 'Cultural'];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = activeFilter === 'All' ? galleryItems : galleryItems.filter(i => i.category === activeFilter);

  return (
    <div>
      {/* Hero */}
      <section style={{ padding: '120px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>
            <Camera size={40} style={{ verticalAlign: 'middle', marginRight: '12px' }} />
            Campus Gallery
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Explore life at CBIT Kolar through our lens.</p>
        </div>
      </section>

      {/* Filters */}
      <section>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '48px' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveFilter(cat)} style={{
              padding: '10px 24px', borderRadius: '24px', fontWeight: 600, fontSize: '0.9rem',
              background: activeFilter === cat ? 'linear-gradient(45deg, var(--secondary), var(--primary))' : 'rgba(255,255,255,0.05)',
              color: 'white', border: activeFilter === cat ? 'none' : '1px solid var(--border-glass)',
              cursor: 'pointer', transition: 'all 0.3s',
            }}>{cat}</button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section style={{ paddingBottom: '100px' }}>
        <div className="container">
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '16px',
          }}>
            {filtered.map((item, i) => (
              <div key={i} onClick={() => setLightbox(i)} style={{
                position: 'relative', borderRadius: '12px', overflow: 'hidden',
                cursor: 'pointer', aspectRatio: '4/3', transition: 'transform 0.3s',
              }}
              onMouseOver={e => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                <img src={item.src} alt={item.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px',
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                }}>
                  <p style={{ fontWeight: 600 }}>{item.caption}</p>
                  <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>{item.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div onClick={() => setLightbox(null)} style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999,
          background: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
        }}>
          <div style={{ maxWidth: '90vw', maxHeight: '85vh' }}>
            <img src={filtered[lightbox].src.replace('w=600', 'w=1200')} alt="" style={{ maxWidth: '100%', maxHeight: '80vh', borderRadius: '12px' }} />
            <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '1.2rem' }}>{filtered[lightbox].caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
