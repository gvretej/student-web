"use client";
import { useState } from 'react';
import { Clock } from 'lucide-react';

const timetableData: Record<string, any[]> = {
  CSE: [
    { time: '09:00 - 10:00', mon: 'Data Structures', tue: 'OS Lab', wed: 'DBMS', thu: 'Networks', fri: 'AI & ML' },
    { time: '10:00 - 11:00', mon: 'DBMS', tue: 'Data Structures', wed: 'OS', thu: 'AI & ML', fri: 'Networks' },
    { time: '11:15 - 12:15', mon: 'OS', tue: 'Networks', wed: 'Data Structures', thu: 'DBMS Lab', fri: 'Seminar' },
    { time: '01:00 - 02:00', mon: 'AI & ML', tue: 'Mini Project', wed: 'Networks Lab', thu: 'Data Structures', fri: 'OS' },
    { time: '02:00 - 03:00', mon: 'Mini Project', tue: 'Mini Project', wed: 'Networks Lab', thu: 'Sports', fri: 'Library' },
  ],
  AIML: [
    { time: '09:00 - 10:00', mon: 'Deep Learning', tue: 'NLP', wed: 'Computer Vision', thu: 'Statistics', fri: 'DL Lab' },
    { time: '10:00 - 11:00', mon: 'NLP', tue: 'Deep Learning', wed: 'Statistics', thu: 'Computer Vision', fri: 'DL Lab' },
    { time: '11:15 - 12:15', mon: 'Statistics', tue: 'Computer Vision', wed: 'Deep Learning', thu: 'NLP Lab', fri: 'Seminar' },
    { time: '01:00 - 02:00', mon: 'Computer Vision', tue: 'Project', wed: 'NLP', thu: 'Deep Learning', fri: 'Statistics' },
    { time: '02:00 - 03:00', mon: 'Project', tue: 'Project', wed: 'Elective', thu: 'Sports', fri: 'Library' },
  ],
};

const departments = ['CSE', 'AIML'];
const days = ['mon', 'tue', 'wed', 'thu', 'fri'];
const dayLabels = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export default function TimetablePage() {
  const [dept, setDept] = useState('CSE');

  const data = timetableData[dept] || timetableData['CSE'];

  return (
    <div>
      <section style={{ padding: '120px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>
            <Clock size={40} style={{ verticalAlign: 'middle', marginRight: '12px' }} />
            Class Timetable
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Semester-wise timetable for each department</p>
        </div>
      </section>

      <section>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '48px' }}>
          {departments.map(d => (
            <button key={d} onClick={() => setDept(d)} style={{
              padding: '10px 24px', borderRadius: '24px', fontWeight: 600, fontSize: '0.9rem',
              background: dept === d ? 'linear-gradient(45deg, var(--secondary), var(--primary))' : 'rgba(255,255,255,0.05)',
              color: 'white', border: dept === d ? 'none' : '1px solid var(--border-glass)',
              cursor: 'pointer', transition: 'all 0.3s',
            }}>{d}</button>
          ))}
        </div>
      </section>

      <section style={{ paddingBottom: '100px' }}>
        <div className="container">
          <div className="glass-panel" style={{ padding: '32px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
              <thead>
                <tr>
                  <th style={thStyle}>Time</th>
                  {dayLabels.map(d => <th key={d} style={thStyle}>{d}</th>)}
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => (
                  <tr key={i}>
                    <td style={{ ...tdStyle, color: 'var(--primary)', fontWeight: 700 }}>{row.time}</td>
                    {days.map(d => (
                      <td key={d} style={{
                        ...tdStyle,
                        background: row[d]?.includes('Lab') ? 'rgba(0,229,255,0.08)' :
                                    row[d]?.includes('Project') ? 'rgba(255,0,122,0.08)' : 'transparent',
                      }}>{row[d]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

const thStyle: React.CSSProperties = {
  padding: '16px', borderBottom: '2px solid var(--border-glass)', color: 'var(--primary)', fontSize: '0.95rem', fontWeight: 700,
};
const tdStyle: React.CSSProperties = {
  padding: '14px', borderBottom: '1px solid var(--border-glass)', fontSize: '0.9rem', color: 'var(--text-muted)',
};
