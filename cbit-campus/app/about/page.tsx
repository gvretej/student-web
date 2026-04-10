"use client";
import { Award, BookOpen, Building2, Shield, Users, Target, Eye } from 'lucide-react';

export default function AboutPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section style={{ padding: '120px 0 60px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(74,0,224,0.15), rgba(0,229,255,0.1))' }}>
        <div className="container">
          <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>About CBIT</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
            C.Byregowda Institute of Technology — Shaping engineers who shape the world.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
            <div className="glass-panel" style={{ padding: '40px' }}>
              <Eye size={40} color="var(--primary)" style={{ marginBottom: '16px' }} />
              <h2 style={{ marginBottom: '16px' }}>Our Vision</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
                To be a globally recognized institution of excellence in technical education, research, and innovation,
                producing competent engineers who contribute to society and the nation with integrity and professionalism.
              </p>
            </div>
            <div className="glass-panel" style={{ padding: '40px' }}>
              <Target size={40} color="var(--accent)" style={{ marginBottom: '16px' }} />
              <h2 style={{ marginBottom: '16px' }}>Our Mission</h2>
              <ul style={{ color: 'var(--text-muted)', lineHeight: 2, paddingLeft: '20px' }}>
                <li>Provide quality education through innovative teaching methodologies.</li>
                <li>Foster research culture and industry collaboration.</li>
                <li>Develop socially responsible engineers with ethical values.</li>
                <li>Promote entrepreneurship and lifelong learning.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Chairman's Message */}
      <section className="section" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '48px', alignItems: 'center' }}>
          <div style={{ width: 280, height: 320, background: 'linear-gradient(135deg, var(--secondary), var(--primary))', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Users size={80} color="white" />
          </div>
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Chairman's Message</h2>
            <p style={{ color: 'var(--primary)', fontWeight: 600, marginBottom: '16px' }}>Sri C. Byregowda, Founder & Chairman</p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: '16px' }}>
              "Education is the most powerful weapon which you can use to change the world. At CBIT, we are committed
              to providing world-class technical education that empowers our students to become innovative problem-solvers.
              Located in the culturally rich district of Kolar, our institution blends traditional values with modern
              technological excellence."
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.9 }}>
              "I invite aspiring engineers to join our family and embark on a transformative journey that will
              shape their careers and contribute to the growth of our nation."
            </p>
          </div>
        </div>
      </section>

      {/* Accreditation & Affiliations */}
      <section className="section">
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '48px' }}>Accreditation & Affiliations</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
            {[
              { icon: <Shield size={40} />, title: 'AICTE', desc: 'Approved by All India Council for Technical Education' },
              { icon: <Building2 size={40} />, title: 'VTU', desc: 'Affiliated to Visvesvaraya Technological University, Belagavi' },
              { icon: <Award size={40} />, title: 'NAAC', desc: 'Accredited by National Assessment & Accreditation Council' },
              { icon: <BookOpen size={40} />, title: 'NBA', desc: 'National Board of Accreditation certified programs' },
            ].map((item, i) => (
              <div key={i} className="glass-panel" style={{ padding: '32px', textAlign: 'center' }}>
                <div style={{ color: i % 2 === 0 ? 'var(--primary)' : 'var(--accent)', marginBottom: '16px' }}>{item.icon}</div>
                <h3 style={{ marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
