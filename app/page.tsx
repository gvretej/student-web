"use client";
import { MapPin, Presentation, Briefcase, ChevronRight } from 'lucide-react';
import Ticker from './components/Ticker';

export default function Home() {
  return (
    <div>
      <Ticker />
      {/* Hero Section */}
      <section style={{ height: '90vh', display: 'flex', alignItems: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top:0, left:0, width:'100%', height:'100%', backgroundImage: 'url("https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")', backgroundSize:'cover', backgroundPosition:'center', opacity:0.3, zIndex:-1 }}></div>
        <div className="container" style={{ textAlign: 'center', zIndex: 1 }}>
          <h2 style={{ color: 'var(--primary)', letterSpacing: '2px', textTransform:'uppercase', marginBottom: '16px' }}>Welcome to</h2>
          <h1 className="text-gradient" style={{ fontSize: '4rem', marginBottom: '24px' }}>C.BYREGOWDA<br/>INSTITUTE OF TECHNOLOGY</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 40px' }}>
            Empowering the next generation of engineers with cutting-edge education, world-class facilities, and top-tier placements.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <a href="/admissions" className="btn-primary">Apply Now for 2026</a>
            <a href="/#about" className="btn-outline">Explore Campus</a>
          </div>
        </div>
      </section>

      {/* About Us & Vision */}
      <section id="about" className="section glass-panel" style={{ margin: '0 24px', position: 'relative', top: '-50px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Our Vision for <span className="text-gradient">Excellence</span></h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '16px', lineHeight: 1.8 }}>
              Located in the serene tech-hub of Toradevandahalli, Kolar, CBIT is dedicated to providing technical education that transforms students into innovative engineers. 
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px', lineHeight: 1.8 }}>
              Approved by AICTE and affiliated with VTU, we focus on research, real-world skills, and a pedagogy that matches the rapid evolution of technology.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--primary)' }}>
              <MapPin />
              <span style={{ fontWeight: 600 }}>Toradevandahalli, Kolar</span>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
               <Presentation style={{ color: 'var(--accent)', marginBottom: '16px' }} size={32} />
               <h3>Expert Faculty</h3>
               <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>Learn from industry veterans and PhD scholars.</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
               <Briefcase style={{ color: 'var(--primary)', marginBottom: '16px' }} size={32} />
               <h3>Top Placements</h3>
               <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '8px' }}>Partnerships with top tier IT and Core companies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section id="departments" className="section">
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '40px' }}>Our Departments</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {['Computer Science (CSE)', 'AI & Machine Learning (AIML)', 'Information Technology (IT)', 'Electronics (ECE)', 'Mechanical', 'Civil'].map(dept => (
              <div key={dept} className="glass-panel" style={{ padding: '32px', transition: 'all 0.3s', cursor: 'default' }} onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary)'} onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border-glass)'}>
                <h3 style={{ marginBottom: '16px' }}>{dept}</h3>
                <a href="#" style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: 600 }}>View Course <ChevronRight size={16} /></a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
