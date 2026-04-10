"use client";
import { useState } from 'react';
import { MessageCircle, Send, X, Bot } from 'lucide-react';

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([
    { role: 'bot', text: 'Hello! 👋 I\'m the CBIT Assistant. Ask me about admissions, fees, placements, departments, or anything else!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/chatbot', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'bot', text: data.answer }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: 'Sorry, I cannot connect to the server right now.' }]);
    }
    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button onClick={() => setOpen(!open)} style={{
        position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999,
        width: 60, height: 60, borderRadius: '50%',
        background: 'linear-gradient(45deg, var(--secondary), var(--primary))',
        color: 'white', border: 'none', cursor: 'pointer',
        boxShadow: '0 0 30px rgba(0,229,255,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'transform 0.3s',
      }}>
        {open ? <X size={28} /> : <MessageCircle size={28} />}
      </button>

      {/* Chat Window */}
      {open && (
        <div style={{
          position: 'fixed', bottom: '96px', right: '24px', zIndex: 9998,
          width: '380px', height: '500px', borderRadius: '16px',
          background: 'rgba(10, 15, 30, 0.95)', backdropFilter: 'blur(20px)',
          border: '1px solid var(--border-glass)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        }}>
          {/* Header */}
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-glass)', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Bot size={24} color="var(--primary)" />
            <div>
              <h4 style={{ fontSize: '1rem', margin: 0 }}>CBIT Assistant</h4>
              <span style={{ fontSize: '0.75rem', color: '#00e676' }}>● Online</span>
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '80%', padding: '12px 16px', borderRadius: '12px',
                background: msg.role === 'user' ? 'linear-gradient(45deg, var(--secondary), var(--primary))' : 'rgba(255,255,255,0.08)',
                fontSize: '0.9rem', lineHeight: 1.5,
              }}>{msg.text}</div>
            ))}
            {loading && <div style={{ alignSelf: 'flex-start', padding: '12px 16px', borderRadius: '12px', background: 'rgba(255,255,255,0.08)', fontSize: '0.9rem' }}>Typing...</div>}
          </div>

          {/* Input */}
          <div style={{ padding: '12px', borderTop: '1px solid var(--border-glass)', display: 'flex', gap: '8px' }}>
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Ask me anything..."
              style={{ flex: 1, padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', borderRadius: '8px', color: 'white', fontFamily: 'inherit' }} />
            <button onClick={sendMessage} style={{
              padding: '12px', borderRadius: '8px', background: 'linear-gradient(45deg, var(--secondary), var(--primary))',
              color: 'white', border: 'none', cursor: 'pointer',
            }}><Send size={20} /></button>
          </div>
        </div>
      )}
    </>
  );
}
