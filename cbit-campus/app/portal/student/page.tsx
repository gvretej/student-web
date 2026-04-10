"use client";
import { useEffect, useState } from 'react';
import { Book, Calendar as CalendarIcon, FileCheck, LogOut, CreditCard, BarChart3 } from 'lucide-react';

export default function StudentPortal() {
  const [attendance, setAttendance] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/attendance/demo-student').then(r => r.json()).then(setAttendance).catch(() => {});
  }, []);

  return (
    <div className="container section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h1 className="text-gradient" style={{ fontSize: '2.5rem' }}>Student Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Welcome back, Demo Student • CSE</p>
        </div>
        <a href="/" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px' }}><LogOut size={18} /> Logout</a>
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '40px' }}>
        <a href="/fees" className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '12px', transition: 'all 0.3s' }}
          onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary)'} onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border-glass)'}>
          <CreditCard color="var(--primary)" /> <span style={{ fontWeight: 600 }}>Pay Fees</span>
        </a>
        <a href="/academics/timetable" className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '12px', transition: 'all 0.3s' }}
          onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary)'} onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border-glass)'}>
          <CalendarIcon color="var(--accent)" /> <span style={{ fontWeight: 600 }}>Timetable</span>
        </a>
        <a href="/resources" className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '12px', transition: 'all 0.3s' }}
          onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary)'} onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border-glass)'}>
          <FileCheck color="var(--primary)" /> <span style={{ fontWeight: 600 }}>Resources</span>
        </a>
        <a href="/blog" className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '12px', transition: 'all 0.3s' }}
          onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary)'} onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border-glass)'}>
          <Book color="var(--accent)" /> <span style={{ fontWeight: 600 }}>Campus News</span>
        </a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Grades */}
        <div className="glass-panel" style={{ padding: '32px' }}>
          <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart3 size={20} color="var(--primary)" /> Current Semester Grades
          </h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead><tr style={{ color: 'var(--primary)' }}>
              <th style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-glass)' }}>Course</th>
              <th style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-glass)' }}>Credits</th>
              <th style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-glass)' }}>Grade</th>
            </tr></thead>
            <tbody>
              {[{ c: 'Data Structures', cr: 4, g: 'A' }, { c: 'Operating Systems', cr: 4, g: 'A+' }, { c: 'DBMS', cr: 3, g: 'B+' }, { c: 'Computer Networks', cr: 3, g: 'A' }, { c: 'AI & ML', cr: 4, g: 'A+' }].map((r, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                  <td style={{ padding: '12px 0' }}>{r.c}</td>
                  <td style={{ padding: '12px 0', color: 'var(--text-muted)' }}>{r.cr}</td>
                  <td style={{ padding: '12px 0', color: '#00e676', fontWeight: 700 }}>{r.g}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Attendance Tracker */}
        <div className="glass-panel" style={{ padding: '32px' }}>
          <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CalendarIcon size={20} color="var(--accent)" /> Attendance Tracker
          </h3>
          {attendance.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>Loading attendance data...</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {attendance.map((a, i) => {
                const pct = Math.round((a.present / a.total) * 100);
                return (
                  <div key={i}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{a.subject}</span>
                      <span style={{ color: pct >= 75 ? '#00e676' : 'var(--accent)', fontWeight: 700 }}>{pct}%</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', borderRadius: '4px', background: 'rgba(255,255,255,0.08)' }}>
                      <div style={{ width: `${pct}%`, height: '100%', borderRadius: '4px', background: pct >= 75 ? 'linear-gradient(90deg, var(--primary), #00e676)' : 'linear-gradient(90deg, var(--accent), #ff6b6b)', transition: 'width 1s ease' }} />
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>{a.present}/{a.total} classes attended</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Notices */}
      <div className="glass-panel" style={{ padding: '32px', marginTop: '24px', background: 'rgba(255,0,122,0.03)', borderColor: 'rgba(255,0,122,0.15)' }}>
        <h3 style={{ marginBottom: '12px', color: 'var(--accent)' }}>📢 Digital Notice Board</h3>
        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
          <div style={{ display: 'inline-block', animation: 'scroll 20s linear infinite' }}>
            <span style={{ marginRight: '60px' }}>📌 Semester fee deadline: April 30, 2026</span>
            <span style={{ marginRight: '60px' }}>📌 Library open 24/7 during exams</span>
            <span style={{ marginRight: '60px' }}>📌 Tech Fest INNOVATE 2026 registrations open!</span>
            <span style={{ marginRight: '60px' }}>📌 Placement drive by Infosys on April 20</span>
            <span style={{ marginRight: '60px' }}>📌 Anti-ragging helpline: 1800-180-5522</span>
          </div>
        </div>
        <style>{`@keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>
    </div>
  );
}
