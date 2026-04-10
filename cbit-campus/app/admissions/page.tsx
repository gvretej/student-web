"use client";
import { useState } from 'react';
import { CheckCircle, ChevronRight, GraduationCap } from 'lucide-react';

export default function AdmissionsPage() {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', dob: '', gender: '',
    address: '', tenthMarks: '', twelfthMarks: '', cetRank: '', department: ''
  });

  const update = (field: string, value: string) => setFormData(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    setStatus('Submitting application...');
    try {
      const res = await fetch('http://localhost:5000/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) { setSubmitted(true); setStatus(''); }
      else setStatus('Submission failed. Try again.');
    } catch { setStatus('Error connecting to backend.'); }
  };

  if (submitted) {
    return (
      <div className="container section" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <CheckCircle size={80} color="var(--primary)" />
        <h1 style={{ fontSize: '3rem', marginTop: '24px' }}>Application Submitted!</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '12px' }}>
          Your application to <strong>{formData.department}</strong> has been saved to our database.<br/>
          We will contact you at <strong>{formData.email}</strong>.
        </p>
        <a href="/portal/admin" className="btn-primary" style={{ marginTop: '32px' }}>View in Admin Panel</a>
      </div>
    );
  }

  return (
    <div className="container section">
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h1 className="text-gradient" style={{ fontSize: '3rem' }}>
          <GraduationCap size={40} style={{ verticalAlign: 'middle', marginRight: '12px' }} />
          Online Admissions Portal
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Apply for admission to C.BYREGOWDA INSTITUTE OF TECHNOLOGY — 2026-27</p>
      </div>

      {/* Step Indicators */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '40px' }}>
        {['Personal Info', 'Academic Details', 'Department Selection'].map((label, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: step > i ? 'var(--primary)' : step === i + 1 ? 'var(--secondary)' : 'var(--border-glass)',
              color: 'white', fontWeight: 700, fontSize: '0.9rem'
            }}>{i + 1}</div>
            <span style={{ color: step === i + 1 ? 'white' : 'var(--text-muted)', fontWeight: step === i + 1 ? 700 : 400, fontSize: '0.9rem' }}>{label}</span>
            {i < 2 && <ChevronRight size={16} color="var(--text-muted)" />}
          </div>
        ))}
      </div>

      <div className="glass-panel" style={{ padding: '48px', maxWidth: '700px', margin: '0 auto' }}>
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2>Step 1: Personal Information</h2>
            <input placeholder="Full Name *" value={formData.fullName} onChange={e => update('fullName', e.target.value)} style={inputStyle} />
            <input placeholder="Email Address *" type="email" value={formData.email} onChange={e => update('email', e.target.value)} style={inputStyle} />
            <input placeholder="Phone Number *" type="tel" value={formData.phone} onChange={e => update('phone', e.target.value)} style={inputStyle} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <input placeholder="Date of Birth" type="date" value={formData.dob} onChange={e => update('dob', e.target.value)} style={inputStyle} />
              <select value={formData.gender} onChange={e => update('gender', e.target.value)} style={inputStyle}>
                <option value="">Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <textarea placeholder="Full Address" rows={3} value={formData.address} onChange={e => update('address', e.target.value)} style={{ ...inputStyle, resize: 'vertical' }} />
            <button className="btn-primary" style={{ justifyContent: 'center' }} onClick={() => setStep(2)}>Next: Academic Details →</button>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2>Step 2: Academic Details</h2>
            <input placeholder="10th / SSLC Marks (%)" value={formData.tenthMarks} onChange={e => update('tenthMarks', e.target.value)} style={inputStyle} />
            <input placeholder="12th / PUC Marks (%)" value={formData.twelfthMarks} onChange={e => update('twelfthMarks', e.target.value)} style={inputStyle} />
            <input placeholder="CET / COMEDK Rank (optional)" value={formData.cetRank} onChange={e => update('cetRank', e.target.value)} style={inputStyle} />
            <div style={{ display: 'flex', gap: '16px' }}>
              <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
              <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(3)}>Next: Select Department →</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h2>Step 3: Select Your Department</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {['CSE', 'AIML', 'IT', 'ECE', 'Mechanical', 'Civil'].map(dept => (
                <button key={dept} onClick={() => update('department', dept)} style={{
                  padding: '16px', borderRadius: '8px', border: formData.department === dept ? '2px solid var(--primary)' : '1px solid var(--border-glass)',
                  background: formData.department === dept ? 'rgba(0,229,255,0.1)' : 'rgba(255,255,255,0.03)',
                  color: 'white', fontWeight: 600, cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s'
                }}>{dept}</button>
              ))}
            </div>
            {status && <p style={{ color: 'var(--accent)', textAlign: 'center' }}>{status}</p>}
            <div style={{ display: 'flex', gap: '16px' }}>
              <button className="btn-outline" onClick={() => setStep(2)}>← Back</button>
              <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={handleSubmit}>Submit Application to Database</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '16px',
  background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)',
  borderRadius: '8px', color: 'white', fontFamily: 'inherit', fontSize: '1rem',
};
