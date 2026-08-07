import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Bot, Send, Mic, MicOff, X, Sparkles, ArrowRight, CheckCircle, ShoppingCart } from 'lucide-react';

export const TexAIAssistant = () => {
  const navigate = useNavigate();
  const { isAiOpen, setIsAiOpen, addToCart, openProductDetail } = useApp();
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Hi! 👋 I'm **TexBot**, your B2B sourcing assistant powered by Hugging Face open-source AI.\n\nAsk me to find products under a budget (e.g. *fabrics under ₹200*), compare specs, or add items to your cart!"
    }
  ]);
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  const recRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, busy]);

  if (!isAiOpen) return null;

  const toggleVoice = () => {
    if (listening) {
      if (recRef.current) recRef.current.stop();
      setListening(false);
      return;
    }

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('Speech recognition not supported. Use Chrome or Edge.'); return; }
    
    const rec = new SR();
    recRef.current = rec;
    rec.continuous = false; 
    rec.interimResults = true; 
    rec.lang = 'en-US';
    
    let originalInput = input; // Snapshot of what was in the box before speaking
    
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onerror = (e) => {
      console.error('Speech error:', e.error);
      alert('Microphone Error: ' + e.error + '. Please check your browser microphone permissions.');
      setListening(false);
    };
    
    rec.onresult = e => { 
      let currentTranscript = '';
      for (let i = e.resultIndex; i < e.results.length; ++i) {
        currentTranscript += e.results[i][0].transcript;
      }
      setInput(originalInput + (originalInput ? ' ' : '') + currentTranscript); 
    };
    
    try {
      rec.start();
    } catch (err) {
      console.error(err);
      setListening(false);
    }
  };

  const doSend = async (text) => {
    const q = text || input;
    if (!q.trim() || busy) return;
    setMessages(m => [...m, { sender: 'user', text: q }]);
    setInput('');
    setBusy(true);
    try {
      const hist = messages.map(m => ({ role: m.sender === 'user' ? 'user' : 'assistant', content: m.text }));
      const r = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: q, history: hist })
      });
      if (r.ok) {
        const d = await r.json();
        if (d.cartAction?.type === 'ADD_TO_CART') {
          addToCart(d.cartAction.product, d.cartAction.quantity, d.cartAction.color);
        }
        setMessages(m => [...m, {
          sender: 'ai', text: d.reply, model: d.modelUsed,
          recs: d.recommendations || [], cartAction: d.cartAction
        }]);
      } else {
        setMessages(m => [...m, { sender: 'ai', text: "Sorry, I couldn't process that. Please try again." }]);
      }
    } catch (e) {
      setMessages(m => [...m, { sender: 'ai', text: 'Connection error. Ensure the backend is running.' }]);
    } finally { setBusy(false); }
  };

  const renderFormattedText = (rawText) => {
    if (!rawText) return null;
    const lines = rawText.split('\n');
    return lines.map((line, idx) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      const formatted = parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) return <strong key={pIdx}>{part.slice(2, -2)}</strong>;
        return part;
      });
      if (line.startsWith('### ')) return <h4 key={idx} style={{ fontSize: '0.9rem', fontWeight: 800, marginTop: '8px', marginBottom: '4px', color: 'var(--slate-900)' }}>{line.replace('### ', '')}</h4>;
      if (line.startsWith('• ') || line.startsWith('- ')) return <div key={idx} style={{ marginLeft: '8px', marginBottom: '3px' }}>• {formatted}</div>;
      return <React.Fragment key={idx}>{formatted}{idx < lines.length - 1 && <br />}</React.Fragment>;
    });
  };

  const quickies = [
    "Cotton fabrics under ₹200/m",
    "Add 50 Organic Shirts to cart",
    "Compare silk vs rayon",
    "Show sustainable yarns"
  ];

  return (
    <div style={{
      position: 'fixed', bottom: '20px', right: '20px', width: '420px', maxWidth: 'calc(100vw - 32px)',
      height: '620px', maxHeight: 'calc(100vh - 100px)',
      background: '#FFF', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-2xl)',
      boxShadow: 'var(--shadow-2xl)',
      display: 'flex', flexDirection: 'column', zIndex: 1001,
      overflow: 'hidden', animation: 'slideUp 0.35s var(--ease-out)'
    }}>
      {/* Header with gradient */}
      <div style={{
        padding: '16px 20px',
        background: 'var(--gradient-hero)',
        color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px', height: '38px', borderRadius: '12px',
            background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Bot size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
              TexBot AI <Sparkles size={13} color="#FBBF24" />
            </h3>
            <div style={{ fontSize: '0.68rem', opacity: 0.7 }}>HuggingFace Open-Source</div>
          </div>
        </div>
        <button onClick={() => setIsAiOpen(false)} className="btn-icon" style={{ border: 'none', background: 'rgba(255,255,255,0.1)', color: '#FFF', width: '32px', height: '32px' }}>
          <X size={16} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 bg-slate-50 dark:bg-slate-900 transition-colors">
        {messages.map((msg, i) => (
          <div key={i} style={{
            display: 'flex', flexDirection: 'column',
            alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
            animation: `fadeUp 0.3s var(--ease-out) ${i > messages.length - 3 ? '0s' : '0s'} both`
          }}>
            <div className={`max-w-[88%] px-4 py-3 text-[0.85rem] leading-relaxed shadow-sm
              ${msg.sender === 'user' 
                ? 'rounded-[18px_18px_4px_18px] bg-emerald-500 text-white shadow-emerald-500/20' 
                : 'rounded-[18px_18px_18px_4px] bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {renderFormattedText(msg.text)}
              {msg.model && <div className="text-[0.6rem] opacity-40 mt-1.5 text-right">Engine: {msg.model}</div>}
            </div>

            {msg.cartAction && (
              <div 
                className="bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400"
                style={{
                  marginTop: '6px', padding: '8px 14px',
                  borderRadius: 'var(--radius-md)', fontSize: '0.78rem',
                  display: 'flex', alignItems: 'center', gap: '6px',
                  animation: 'bounceIn 0.4s var(--ease-spring)'
                }}
              >
                <CheckCircle size={14} /> Added {msg.cartAction.quantity}× {msg.cartAction.product.title}!
              </div>
            )}

            {msg.recs?.length > 0 && (
              <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
                {msg.recs.map(r => (
                  <div
                    key={r.id}
                    onClick={() => { navigate(`/product/${r.id}`); setIsAiOpen(false); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px',
                      background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)',
                      cursor: 'pointer', transition: 'all 0.2s var(--ease-smooth)'
                    }}
                    onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--brand-400)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.transform = 'translateX(2px)'; }}
                    onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateX(0)'; }}
                  >
                    <div style={{ width: '44px', height: '44px', borderRadius: '8px', background: 'var(--slate-50)', overflow: 'hidden', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img src={r.images?.[0]} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '4px' }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--slate-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.title}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--slate-500)' }}>₹{r.price?.toLocaleString('en-IN')} • MOQ: {r.moq}</div>
                    </div>
                    <ArrowRight size={14} color="var(--brand-600)" />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {busy && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', background: '#FFF', borderRadius: '16px 16px 16px 4px', border: '1px solid var(--border)', width: 'fit-content' }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{
                width: '8px', height: '8px', borderRadius: '50%', background: 'var(--slate-400)',
                animation: `dotBounce 1.4s ease-in-out ${i * 0.16}s infinite`
              }} />
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Quick Prompts */}
      <div className="px-3 py-2 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700/50 flex gap-1.5 overflow-x-auto transition-colors">
        {quickies.map((q, i) => (
          <button
            key={i}
            onClick={() => doSend(q)}
            className="px-3.5 py-1.5 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[0.72rem] text-slate-600 dark:text-slate-300 whitespace-nowrap cursor-pointer transition-all duration-200 font-medium hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="px-4 py-3 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex gap-2 items-center transition-colors">
        <input
          type="text"
          placeholder={listening ? "Listening..." : "Ask about fabric specs, pricing..."}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && doSend()}
          className="flex-1 rounded-full bg-slate-50 dark:bg-slate-900 border-[1.5px] border-slate-200 dark:border-slate-700 text-[0.84rem] text-slate-900 dark:text-white px-4 py-2 outline-none focus:border-emerald-500 dark:focus:border-emerald-500 transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-500"
        />

        <button
          onClick={toggleVoice}
          className={`w-[38px] h-[38px] shrink-0 flex items-center justify-center rounded-full border transition-all
            ${listening 
              ? 'border-rose-500 text-rose-500 animate-[pulseGlow_1.5s_ease-in-out_infinite]' 
              : 'border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
        >
          {listening ? <MicOff size={16} /> : <Mic size={16} />}
        </button>

        <button
          onClick={() => doSend()}
          className="w-[38px] h-[38px] rounded-full bg-emerald-500 text-white flex items-center justify-center border-none cursor-pointer shrink-0 shadow-[0_2px_8px_rgba(16,185,129,0.3)] hover:scale-110 hover:shadow-[0_4px_14px_rgba(16,185,129,0.4)] transition-all duration-200"
        >
          <Send size={15} />
        </button>
      </div>
    </div>
  );
};
