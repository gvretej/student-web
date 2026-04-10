"use client";
import { useState } from 'react';
import { CreditCard, CheckCircle, IndianRupee } from 'lucide-react';

export default function FeesPage() {
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [amount, setAmount] = useState('75000');
  const [semester, setSemester] = useState('Semester 6');
  const [txnId, setTxnId] = useState('');

  const handlePay = async () => {
    setStep('processing');
    setTimeout(async () => {
      try {
        const res = await fetch('http://localhost:5000/api/fees/pay', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentId: 'demo-student', amount, semester, method: 'Razorpay (Demo)' }),
        });
        const data = await res.json();
        if (data.success) { setTxnId(data.transactionId); setStep('success'); }
      } catch { setStep('form'); }
    }, 2000);
  };

  if (step === 'success') {
    return (
      <div className="container section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
        <CheckCircle size={80} color="#00e676" />
        <h1 style={{ fontSize: '2.5rem', marginTop: '24px' }}>Payment Successful!</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '8px' }}>Transaction ID: <strong style={{ color: 'var(--primary)' }}>{txnId}</strong></p>
        <p style={{ color: 'var(--text-muted)' }}>Amount: ₹{parseInt(amount).toLocaleString()} for {semester}</p>
        <div className="glass-panel" style={{ padding: '24px', marginTop: '24px', textAlign: 'left', width: '400px' }}>
          <p><strong>Receipt:</strong></p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Student: Demo Student<br/>Department: CSE<br/>Method: Razorpay (Demo)<br/>Status: PAID ✅</p>
        </div>
        <a href="/portal/student" className="btn-primary" style={{ marginTop: '24px' }}>Back to Dashboard</a>
      </div>
    );
  }

  if (step === 'processing') {
    return (
      <div className="container section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
        <div style={{ width: 64, height: 64, border: '4px solid var(--border-glass)', borderTop: '4px solid var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <h2 style={{ marginTop: '24px' }}>Processing Payment...</h2>
        <p style={{ color: 'var(--text-muted)' }}>Connecting to Razorpay gateway. Please wait.</p>
      </div>
    );
  }

  return (
    <div className="container section" style={{ display: 'flex', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ padding: '48px', width: '100%', maxWidth: '500px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <CreditCard size={48} color="var(--primary)" />
          <h1 style={{ fontSize: '2rem', marginTop: '12px' }}>Fee Payment</h1>
          <p style={{ color: 'var(--text-muted)' }}>Powered by Razorpay (Demo Mode)</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>Semester</label>
            <select value={semester} onChange={e => setSemester(e.target.value)} style={inputS}>
              <option value="Semester 1">Semester 1</option><option value="Semester 2">Semester 2</option>
              <option value="Semester 3">Semester 3</option><option value="Semester 4">Semester 4</option>
              <option value="Semester 5">Semester 5</option><option value="Semester 6">Semester 6</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>Amount (₹)</label>
            <input value={amount} onChange={e => setAmount(e.target.value)} style={inputS} />
          </div>
          <div className="glass-panel" style={{ padding: '16px', background: 'rgba(0,229,255,0.05)' }}>
            <p style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.3rem', fontWeight: 700 }}>
              <IndianRupee size={20} /> {parseInt(amount || '0').toLocaleString()}
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Tuition Fee • {semester}</p>
          </div>
          <button className="btn-primary" style={{ justifyContent: 'center', width: '100%', fontSize: '1.1rem', padding: '16px' }} onClick={handlePay}>
            Pay ₹{parseInt(amount || '0').toLocaleString()} via Razorpay
          </button>
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>This is a demo. No real payment will be processed.</p>
        </div>
      </div>
    </div>
  );
}

const inputS: React.CSSProperties = {
  width: '100%', padding: '14px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)',
  borderRadius: '8px', color: 'white', fontFamily: 'inherit', fontSize: '1rem',
};
