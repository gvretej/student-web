"use client";
import React from 'react';

export default function Ticker() {
  const notices = [
    "📌 Admissions Open for 2026-27 Academic Year — Apply Now!",
    "📌 Congratulations to the CSE Department for winning the Smart India Hackathon!",
    "📌 Placement Drive by Infosys on April 20th, 2026.",
    "📌 Annual Tech Fest 'INNOVATE 2026' scheduled for May 15th.",
    "📌 Semester examination fee deadline: April 30th, 2026."
  ];

  return (
    <div style={{
      background: 'rgba(0, 229, 255, 0.1)',
      borderBottom: '1px solid var(--border-glass)',
      padding: '10px 0',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{
        display: 'inline-block',
        animation: 'scroll-home 30s linear infinite',
        paddingLeft: '100%'
      }}>
        {notices.map((notice, index) => (
          <span key={index} style={{
            marginRight: '80px',
            color: 'var(--primary)',
            fontWeight: 600,
            fontSize: '0.9rem',
            letterSpacing: '0.5px'
          }}>
            {notice}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes scroll-home {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
}
