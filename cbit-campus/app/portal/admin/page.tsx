"use client";
import React, { useEffect, useState } from 'react';
import { Users, Mail, Bell, Calendar, GraduationCap, BookOpen, Megaphone, PlusCircle } from 'lucide-react';

export default function AdminPanel() {
  const [stats, setStats] = useState<any>({});
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  // Event/Notice creation form
  const [eventForm, setEventForm] = useState({ title: '', description: '', date: '', category: '', department: '' });
  const [noticeForm, setNoticeForm] = useState({ title: '', content: '', priority: 'NORMAL' });
  const [formMsg, setFormMsg] = useState('');

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:5000/api/stats').then(r => r.json()),
      fetch('http://localhost:5000/api/inquiries').then(r => r.json()),
      fetch('http://localhost:5000/api/admissions').then(r => r.json()),
    ]).then(([s, i, a]) => {
      setStats(s); setInquiries(i); setApplications(a); setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const createEvent = async () => {
    const res = await fetch('http://localhost:5000/api/events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(eventForm) });
    if (res.ok) { setFormMsg('Event created!'); setEventForm({ title: '', description: '', date: '', category: '', department: '' }); }
  };

  const createNotice = async () => {
    const res = await fetch('http://localhost:5000/api/notices', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(noticeForm) });
    if (res.ok) { setFormMsg('Notice published!'); setNoticeForm({ title: '', content: '', priority: 'NORMAL' }); }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Bell size={18} /> },
    { id: 'inquiries', label: 'Inquiries', icon: <Mail size={18} /> },
    { id: 'applications', label: 'Applications', icon: <GraduationCap size={18} /> },
    { id: 'create', label: 'Create Event/Notice', icon: <PlusCircle size={18} /> },
  ];

  return (
    <div className="container section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem' }}>Admin Dashboard</h1>
        <span className="btn-outline" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>SuperAdmin</span>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', flexWrap: 'wrap' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            padding: '10px 20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px',
            background: activeTab === t.id ? 'linear-gradient(45deg, var(--secondary), var(--primary))' : 'rgba(255,255,255,0.05)',
            color: 'white', border: activeTab === t.id ? 'none' : '1px solid var(--border-glass)',
            cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', transition: 'all 0.3s',
          }}>{t.icon} {t.label}</button>
        ))}
      </div>

      {loading ? <p style={{ color: 'var(--text-muted)' }}>Loading from backend...</p> : (
        <>
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
              <StatCard icon={<Mail />} title="Inquiries" value={stats.totalInquiries || 0} />
              <StatCard icon={<GraduationCap />} title="Applications" value={stats.totalApplications || 0} />
              <StatCard icon={<Calendar />} title="Events" value={stats.totalEvents || 0} />
              <StatCard icon={<Megaphone />} title="Notices" value={stats.totalNotices || 0} />
              <StatCard icon={<Users />} title="Faculty" value={stats.totalFaculty || 0} />
            </div>
          )}

          {/* INQUIRIES TAB */}
          {activeTab === 'inquiries' && (
            <div className="glass-panel" style={{ padding: '32px' }}>
              <h2 style={{ marginBottom: '24px' }}>Contact Inquiries (Live DB)</h2>
              {inquiries.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No inquiries yet.</p> : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead><tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--primary)' }}>
                      <th style={thS}>Date</th><th style={thS}>Name</th><th style={thS}>Email</th><th style={thS}>Dept</th><th style={thS}>Message</th><th style={thS}>Status</th>
                    </tr></thead>
                    <tbody>{inquiries.map(inq => (
                      <tr key={inq.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                        <td style={tdS}>{new Date(inq.createdAt).toLocaleDateString()}</td>
                        <td style={{ ...tdS, fontWeight: 600 }}>{inq.name}</td>
                        <td style={tdS}>{inq.email}</td>
                        <td style={tdS}><span style={badgeS}>{inq.program || 'N/A'}</span></td>
                        <td style={{ ...tdS, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{inq.message}</td>
                        <td style={{ ...tdS, color: inq.status === 'PENDING' ? 'var(--accent)' : 'var(--primary)' }}>{inq.status}</td>
                      </tr>
                    ))}</tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* APPLICATIONS TAB */}
          {activeTab === 'applications' && (
            <div className="glass-panel" style={{ padding: '32px' }}>
              <h2 style={{ marginBottom: '24px' }}>Admission Applications (Live DB)</h2>
              {applications.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No applications yet. Go to /admissions to submit one.</p> : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead><tr style={{ borderBottom: '1px solid var(--border-glass)', color: 'var(--primary)' }}>
                      <th style={thS}>Date</th><th style={thS}>Name</th><th style={thS}>Email</th><th style={thS}>Phone</th><th style={thS}>Dept</th><th style={thS}>10th</th><th style={thS}>12th</th><th style={thS}>Status</th>
                    </tr></thead>
                    <tbody>{applications.map(app => (
                      <tr key={app.id} style={{ borderBottom: '1px solid var(--border-glass)' }}>
                        <td style={tdS}>{new Date(app.createdAt).toLocaleDateString()}</td>
                        <td style={{ ...tdS, fontWeight: 600 }}>{app.fullName}</td>
                        <td style={tdS}>{app.email}</td>
                        <td style={tdS}>{app.phone}</td>
                        <td style={tdS}><span style={badgeS}>{app.department}</span></td>
                        <td style={tdS}>{app.tenthMarks}%</td>
                        <td style={tdS}>{app.twelfthMarks}%</td>
                        <td style={{ ...tdS, color: 'var(--accent)' }}>{app.status}</td>
                      </tr>
                    ))}</tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* CREATE EVENT/NOTICE TAB */}
          {activeTab === 'create' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div className="glass-panel" style={{ padding: '32px' }}>
                <h2 style={{ marginBottom: '24px' }}>Create Event</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <input placeholder="Event Title" value={eventForm.title} onChange={e => setEventForm(p => ({ ...p, title: e.target.value }))} style={inputS} />
                  <textarea placeholder="Description" rows={3} value={eventForm.description} onChange={e => setEventForm(p => ({ ...p, description: e.target.value }))} style={{ ...inputS, resize: 'vertical' }} />
                  <input type="date" value={eventForm.date} onChange={e => setEventForm(p => ({ ...p, date: e.target.value }))} style={inputS} />
                  <input placeholder="Category (Technical, Cultural...)" value={eventForm.category} onChange={e => setEventForm(p => ({ ...p, category: e.target.value }))} style={inputS} />
                  <button className="btn-primary" style={{ justifyContent: 'center' }} onClick={createEvent}>Publish Event</button>
                </div>
              </div>
              <div className="glass-panel" style={{ padding: '32px' }}>
                <h2 style={{ marginBottom: '24px' }}>Publish Notice</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <input placeholder="Notice Title" value={noticeForm.title} onChange={e => setNoticeForm(p => ({ ...p, title: e.target.value }))} style={inputS} />
                  <textarea placeholder="Notice Content" rows={4} value={noticeForm.content} onChange={e => setNoticeForm(p => ({ ...p, content: e.target.value }))} style={{ ...inputS, resize: 'vertical' }} />
                  <select value={noticeForm.priority} onChange={e => setNoticeForm(p => ({ ...p, priority: e.target.value }))} style={inputS}>
                    <option value="NORMAL">Normal Priority</option>
                    <option value="HIGH">High Priority</option>
                  </select>
                  <button className="btn-primary" style={{ justifyContent: 'center' }} onClick={createNotice}>Publish Notice</button>
                </div>
              </div>
              {formMsg && <p style={{ color: 'var(--primary)', fontWeight: 700, gridColumn: '1 / -1', textAlign: 'center' }}>{formMsg}</p>}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function StatCard({ icon, title, value }: { icon: React.ReactNode, title: string, value: number }) {
  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
      <div style={{ color: 'var(--primary)', background: 'rgba(0,229,255,0.1)', padding: '16px', borderRadius: '12px' }}>{icon}</div>
      <div><h3 style={{ fontSize: '2rem', marginBottom: '4px' }}>{value}</h3><p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{title}</p></div>
    </div>
  );
}

const thS: React.CSSProperties = { padding: '16px' };
const tdS: React.CSSProperties = { padding: '16px', color: 'var(--text-muted)' };
const badgeS: React.CSSProperties = { background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem' };
const inputS: React.CSSProperties = { width: '100%', padding: '14px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', borderRadius: '8px', color: 'white', fontFamily: 'inherit' };
