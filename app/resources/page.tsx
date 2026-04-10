"use client";
import { FileDown, BookOpen, Calendar } from 'lucide-react';

const resources = [
  { title: '1st Semester Syllabus - All Departments', type: 'Syllabus', dept: 'All', icon: <BookOpen size={24} /> },
  { title: '2nd Semester Syllabus - CSE', type: 'Syllabus', dept: 'CSE', icon: <BookOpen size={24} /> },
  { title: '3rd Semester Syllabus - AIML', type: 'Syllabus', dept: 'AIML', icon: <BookOpen size={24} /> },
  { title: 'Previous Year Papers - Data Structures (2025)', type: 'Question Paper', dept: 'CSE', icon: <FileDown size={24} /> },
  { title: 'Previous Year Papers - Engineering Mathematics (2025)', type: 'Question Paper', dept: 'All', icon: <FileDown size={24} /> },
  { title: 'Previous Year Papers - Digital Electronics (2024)', type: 'Question Paper', dept: 'ECE', icon: <FileDown size={24} /> },
  { title: 'Academic Calendar 2026-27', type: 'Calendar', dept: 'All', icon: <Calendar size={24} /> },
  { title: 'Examination Timetable - April 2026', type: 'Calendar', dept: 'All', icon: <Calendar size={24} /> },
];

export default function ResourcesPage() {
  return (
    <div>
      <section style={{ padding: '120px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Downloadable Resources</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Syllabus PDFs, previous year question papers, and academic calendar.</p>
        </div>
      </section>

      <section style={{ paddingBottom: '100px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
            {resources.map((r, i) => (
              <div key={i} className="glass-panel" style={{
                padding: '24px', display: 'flex', alignItems: 'center', gap: '20px',
                cursor: 'pointer', transition: 'all 0.3s',
              }}
              onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border-glass)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <div style={{ color: 'var(--primary)', background: 'rgba(0,229,255,0.1)', padding: '14px', borderRadius: '12px', flexShrink: 0 }}>{r.icon}</div>
                <div>
                  <h3 style={{ fontSize: '1rem', marginBottom: '4px' }}>{r.title}</h3>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span style={{ background: 'rgba(255,255,255,0.08)', padding: '2px 8px', borderRadius: '8px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{r.type}</span>
                    <span style={{ background: 'rgba(255,255,255,0.08)', padding: '2px 8px', borderRadius: '8px', fontSize: '0.75rem', color: 'var(--primary)' }}>{r.dept}</span>
                  </div>
                </div>
                <FileDown size={20} color="var(--text-muted)" style={{ marginLeft: 'auto', flexShrink: 0 }} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
