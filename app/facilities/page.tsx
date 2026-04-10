"use client";
import { Laptop, Book, Dumbbell, Coffee, Wifi, Cpu } from 'lucide-react';

const facilities = [
  {
    title: 'Advanced AI & ML Labs',
    desc: 'Powered by NVIDIA RTX workstations and edge computing devices for deep learning research.',
    icon: <Cpu size={40} color="var(--primary)" />,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Digital Library',
    desc: 'Access to 50,000+ volumes, IEEE journals, and quiet zones with high-speed fiber internet.',
    icon: <Book size={40} color="var(--accent)" />,
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Smart Classrooms',
    desc: 'Fully air-conditioned lecture halls equipped with interactive digital boards and immersive audio.',
    icon: <Laptop size={40} color="var(--primary)" />,
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Sports Complex',
    desc: 'Olympic-sized athletics track, indoor badminton courts, and state-of-the-art gymnasium.',
    icon: <Dumbbell size={40} color="var(--accent)" />,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Tech-Hub Cafeteria',
    desc: 'Modern dining experience with multi-cuisine options and a relaxed lounge for student networking.',
    icon: <Coffee size={40} color="var(--primary)" />,
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Campus-wide WiFi',
    desc: 'Secure 1Gbps dedicated fiber line providing seamless connectivity across every corner of the campus.',
    icon: <Wifi size={40} color="var(--accent)" />,
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export default function FacilitiesPage() {
  return (
    <div>
      <section style={{ padding: '120px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>World-Class Facilities</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
            We provide an environment that fosters innovation, creativity, and peak academic performance. 
            Explore our state-of-the-art infrastructure designed for the future of engineering.
          </p>
        </div>
      </section>

      <section style={{ paddingBottom: '120px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px' }}>
          {facilities.map((f, i) => (
            <div key={i} className="glass-panel" style={{ overflow: 'hidden', padding: 0 }}>
              <div style={{ height: '220px', overflow: 'hidden' }}>
                <img src={f.image} alt={f.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} 
                     onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'} 
                     onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
              </div>
              <div style={{ padding: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                  {f.icon}
                  <h3 style={{ fontSize: '1.5rem' }}>{f.title}</h3>
                </div>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
