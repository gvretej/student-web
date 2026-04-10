"use client";
import { useState } from 'react';
import { LogIn, UserPlus, Shield } from 'lucide-react';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError(''); setLoading(true);
    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const body = isLogin ? { email, password } : { email, password, name };
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('cbit_user', JSON.stringify(data.user));
        window.location.href = data.user.role === 'ADMIN' ? '/portal/admin' : '/portal/student';
      } else {
        setError(data.error || 'Authentication failed');
      }
    } catch { setError('Cannot connect to backend server'); }
    setLoading(false);
  };

  const demoLogin = async (role: string) => {
    const creds = role === 'ADMIN' ? { email: 'admin@cbit.edu', password: 'admin123' } : { email: 'student@cbit.edu', password: 'student123' };
    setEmail(creds.email); setPassword(creds.password);
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(creds),
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('cbit_user', JSON.stringify(data.user));
        window.location.href = data.user.role === 'ADMIN' ? '/portal/admin' : '/portal/student';
      }
    } catch { setError('Seed data first! Visit /api/seed'); }
  };

  return (
    <div style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ padding: '48px', width: '100%', maxWidth: '450px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Shield size={48} color="var(--primary)" />
          <h1 style={{ fontSize: '2rem', marginTop: '12px' }}>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>C.Byregowda Institute of Technology</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {!isLogin && <input placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} style={inputS} />}
          <input placeholder="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)} style={inputS} />
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} style={inputS}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
          {error && <p style={{ color: 'var(--accent)', fontSize: '0.9rem', textAlign: 'center' }}>{error}</p>}
          <button className="btn-primary" style={{ justifyContent: 'center', width: '100%' }} onClick={handleSubmit} disabled={loading}>
            {loading ? 'Processing...' : isLogin ? <><LogIn size={18} /> Sign In</> : <><UserPlus size={18} /> Register</>}
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <button onClick={() => setIsLogin(!isLogin)} style={{ color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
            {isLogin ? "Don't have an account? Register" : 'Already have an account? Sign In'}
          </button>
        </div>

        <div style={{ borderTop: '1px solid var(--border-glass)', marginTop: '24px', paddingTop: '24px' }}>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '12px' }}>Quick Demo Access</p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn-outline" onClick={() => demoLogin('STUDENT')} style={{ flex: 1, justifyContent: 'center', fontSize: '0.9rem' }}>Student Demo</button>
            <button className="btn-primary" onClick={() => demoLogin('ADMIN')} style={{ flex: 1, justifyContent: 'center', fontSize: '0.9rem' }}>Admin Demo</button>
          </div>
        </div>
      </div>
    </div>
  );
}

const inputS: React.CSSProperties = {
  width: '100%', padding: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)',
  borderRadius: '8px', color: 'white', fontFamily: 'inherit', fontSize: '1rem',
};
