"use client";
import { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function ContactPage() {
  const [status, setStatus] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('Submitting...');
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);
    
    try {
      const res = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) setStatus('Inquiry submitted successfully! We will contact you soon.');
      else setStatus('Failed to submit inquiry.');
    } catch (e) {
      setStatus('Error connecting to backend.');
    }
  };

  return (
    <div className="container section">
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 className="text-gradient" style={{ fontSize: '3rem' }}>Contact & Admissions</h1>
        <p style={{ color: 'var(--text-muted)' }}>Get in touch with our admissions office or visit the campus.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        {/* Contact Form */}
        <div className="glass-panel" style={{ padding: '40px' }}>
          <h2 style={{ marginBottom: '24px' }}>Send an Inquiry</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <input name="name" type="text" placeholder="Full Name" required style={inputStyle} />
            <input name="email" type="email" placeholder="Email Address" required style={inputStyle} />
            <input name="phone" type="tel" placeholder="Phone Number" style={inputStyle} />
            <select name="program" style={inputStyle}>
              <option value="" disabled selected>Select Department of Interest</option>
              <option value="CSE">Computer Science (CSE)</option>
              <option value="AIML">AI & Machine Learning</option>
              <option value="MECH">Mechanical Engineering</option>
              <option value="CIVIL">Civil Engineering</option>
              <option value="IT">Information Technology</option>
              <option value="ECE">Electronics (ECE)</option>
            </select>
            <textarea name="message" placeholder="Your Message" rows={5} required style={{ ...inputStyle, resize: 'vertical' }}></textarea>
            <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>Submit to Database</button>
            {status && <p style={{ color: 'var(--primary)', textAlign: 'center', fontWeight: 'bold' }}>{status}</p>}
          </form>
        </div>

        {/* Map & Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div className="glass-panel" style={{ padding: '24px', overflow: 'hidden', height: '300px' }}>
            {/* Google Maps Embed Placeholder - using a generic interactive map iframe for Toradevandahalli Kolar area approx */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15545!2d78.1!3d13.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sen!2sin!4v1"
              width="100%" height="100%" style={{ border: 0, borderRadius: '8px' }} loading="lazy">
            </iframe>
          </div>
          
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h3 style={{ marginBottom: '24px' }}>Campus Information</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <MapPin color="var(--primary)" /> <span>Toradevandahalli, Kolar District, Karnataka</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Phone color="var(--primary)" /> <span>+91 800 555 0199</span>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Mail color="var(--primary)" /> <span>admissions@cbitkolar.edu.in</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '16px',
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid var(--border-glass)',
  borderRadius: '8px',
  color: 'white',
  fontFamily: 'inherit'
};
