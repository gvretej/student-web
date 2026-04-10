"use client";
import { useState, useEffect } from 'react';
import type { Metadata } from "next";
import "./globals.css";
import Chatbot from "./components/Chatbot";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [lang, setLang] = useState('EN');

  useEffect(() => {
    // Register Service Worker for PWA
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(reg => {
          console.log('SW registered:', reg);
        }).catch(err => {
          console.log('SW registration failed:', err);
        });
      });
    }
  }, []);

  const toggleLang = () => {
    setLang(prev => prev === 'EN' ? 'KN' : 'EN');
  };

  return (
    <html lang={lang === 'EN' ? 'en' : 'kn'}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#05050A" />
        <title>{lang === 'EN' ? "CBIT Kolar | Smart Campus" : "ಸಿಬಿಐಟಿ ಕೋಲಾರ | ಸ್ಮಾರ್ಟ್ ಕ್ಯಾಂಪಸ್"}</title>
      </head>
      <body>
        <nav className="navbar">
          <div className="container nav-flex">
            <a href="/" className="nav-logo">
              <span>CBIT</span>
              <span>KOLAR</span>
            </a>
            <div className="nav-links">
              <a href="/about">{lang === 'EN' ? 'About' : 'ಬಗ್ಗೆ'}</a>
              <a href="/admissions">{lang === 'EN' ? 'Admissions' : 'ಪ್ರವೇಶಗಳು'}</a>
              <a href="/placements">{lang === 'EN' ? 'Placements' : 'ಉದ್ಯೋಗ'}</a>
              <a href="/faculty">{lang === 'EN' ? 'Faculty' : 'ಬೋಧಕರು'}</a>
              <a href="/facilities">{lang === 'EN' ? 'Facilities' : 'ಸೌಲಭ್ಯಗಳು'}</a>
              <a href="/gallery">{lang === 'EN' ? 'Gallery' : 'ಗ್ಯಾಲರಿ'}</a>
              <a href="/contact">{lang === 'EN' ? 'Contact' : 'ಸಂಪರ್ಕ'}</a>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexShrink: 0, alignItems: 'center' }}>
              <button 
                onClick={toggleLang}
                className="btn-outline" 
                style={{ 
                  padding: '6px 12px', 
                  fontSize: '0.8rem', 
                  borderColor: 'var(--primary)',
                  color: 'var(--primary)',
                  background: 'transparent',
                  cursor: 'pointer',
                  fontWeight: 700
                }}
              >
                {lang === 'EN' ? 'ಕನ್ನಡ' : 'English'}
              </button>
              <a href="/login" className="btn-outline" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
                {lang === 'EN' ? 'Login' : 'ಲಾಗಿನ್'}
              </a>
              <a href="/portal/admin" className="btn-primary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
                {lang === 'EN' ? 'Admin' : 'ಅಡ್ಮಿನ್'}
              </a>
            </div>
          </div>
        </nav>
        <main style={{ paddingTop: '80px' }}>{children}</main>

        {/* Chatbot */}
        <Chatbot />

        {/* Footer */}
        <footer style={{ background: 'rgba(5,5,10,0.95)', borderTop: '1px solid var(--border-glass)', padding: '60px 0 24px' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '40px', marginBottom: '40px' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>CBIT Kolar</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  C.Byregowda Institute of Technology<br />Toradevandahalli, Kolar District<br />Karnataka, India
                </p>
              </div>
              <div>
                <h4 style={{ color: 'var(--primary)', marginBottom: '16px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{lang === 'EN' ? 'Academics' : 'ಶೈಕ್ಷಣಿಕ'}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                   <a href="/admissions" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{lang === 'EN' ? 'Admissions' : 'ಪ್ರವೇಶಗಳು'}</a>
                   <a href="/facilities" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{lang === 'EN' ? 'Facilities' : 'ಸೌಲಭ್ಯಗಳು'}</a>
                   <a href="/faculty" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{lang === 'EN' ? 'Faculty' : 'ಬೋಧಕರು'}</a>
                  <a href="/resources" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{lang === 'EN' ? 'Resources' : 'ಸಂಪನ್ಮೂಲಗಳು'}</a>
                </div>
              </div>
              <div>
                <h4 style={{ color: 'var(--primary)', marginBottom: '16px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{lang === 'EN' ? 'Campus' : 'ಕ್ಯಾಂಪಸ್'}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <a href="/about" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{lang === 'EN' ? 'About Us' : 'ನಮ್ಮ ಬಗ್ಗೆ'}</a>
                  <a href="/placements" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{lang === 'EN' ? 'Placements' : 'ಉದ್ಯೋಗ'}</a>
                  <a href="/gallery" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{lang === 'EN' ? 'Gallery' : 'ಗ್ಯಾಲರಿ'}</a>
                </div>
              </div>
              <div>
                <h4 style={{ color: 'var(--primary)', marginBottom: '16px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{lang === 'EN' ? 'Portal' : 'ಪೋರ್ಟಲ್'}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <a href="/login" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{lang === 'EN' ? 'Login' : 'ಲಾಗಿನ್'}</a>
                  <a href="/portal/student" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{lang === 'EN' ? 'Student Portal' : 'ವಿದ್ಯಾರ್ಥಿ ಪೋರ್ಟಲ್'}</a>
                  <a href="/contact" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{lang === 'EN' ? 'Contact Us' : 'ಸಂಪರ್ಕಿಸಿ'}</a>
                </div>
              </div>
            </div>
            <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              © 2026 C.Byregowda Institute of Technology, Kolar. All rights reserved. | Approved by AICTE | Affiliated to VTU
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
