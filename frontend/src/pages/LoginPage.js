import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '', role: 'PLAYER' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      await login(form.email, form.password, form.role);
      nav('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    }
    setLoading(false);
  };

  return (
    <div style={S.page}>
      <div style={S.accent1}/><div style={S.accent2}/>
      <div style={S.card}>
        <div style={S.logo}>PLAY<span style={{color:'#1a6b3a'}}>SYNC</span></div>
        <h2 style={S.title}>WELCOME BACK</h2>
        <p style={S.sub}>Sign in to your account to continue</p>
        <div style={S.roleToggle}>
          {['PLAYER','ADMIN'].map(r=>(
            <button key={r} onClick={()=>setForm({...form,role:r})}
              style={{...S.roleBtn,..( form.role===r?S.roleBtnActive:{})}}>
              <i className={r==='ADMIN'?'ti ti-shield':'ti ti-user'}/> {r}
            </button>
          ))}
        </div>
        <form onSubmit={handle}>
          <div style={S.formGroup}><label style={S.label}>Email</label>
            <input style={S.input} type="email" value={form.email} placeholder="you@email.com"
              onChange={e=>setForm({...form,email:e.target.value})} required /></div>
          <div style={S.formGroup}><label style={S.label}>Password</label>
            <input style={S.input} type="password" value={form.password} placeholder="••••••••"
              onChange={e=>setForm({...form,password:e.target.value})} required /></div>
          {error && <div style={S.error}>{error}</div>}
          <button type="submit" style={S.btn} disabled={loading}>
            {loading ? 'Signing in...' : <><i className="ti ti-login"/> Sign In</>}
          </button>
        </form>
        <p style={S.switch}>Don't have an account? <Link to="/register" style={S.slink}>Create one</Link></p>
        <div style={S.demo}><strong style={{color:'#1a6b3a'}}>Demo:</strong> Player → player@demo.com / 123456 | Admin → admin@demo.com / 123456</div>
      </div>
    </div>
  );
}

const S = {
  page:{minHeight:'100vh',background:'#083520',display:'flex',alignItems:'center',justifyContent:'center',position:'relative',overflow:'hidden'},
  accent1:{position:'absolute',left:-120,bottom:-120,width:400,height:400,background:'#1a6b3a',borderRadius:'50%',opacity:0.15},
  accent2:{position:'absolute',right:-80,top:-80,width:300,height:300,background:'#b5e550',borderRadius:'50%',opacity:0.08},
  card:{background:'#fff',borderRadius:12,padding:'2.5rem',width:420,maxWidth:'95vw',position:'relative',zIndex:1,boxShadow:'0 24px 64px rgba(0,0,0,0.3)'},
  logo:{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2.25rem',color:'#083520',letterSpacing:2},
  title:{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.75rem',color:'#083520',margin:'0.25rem 0',letterSpacing:1},
  sub:{fontSize:'0.85rem',color:'#6b7280',marginBottom:'2rem'},
  roleToggle:{display:'flex',background:'#f3f4f6',borderRadius:6,padding:4,marginBottom:'1.5rem',gap:4},
  roleBtn:{flex:1,padding:'0.5rem',borderRadius:4,border:'none',fontSize:'0.8rem',fontWeight:600,cursor:'pointer',color:'#6b7280',background:'transparent'},
  roleBtnActive:{background:'#fff',color:'#083520',boxShadow:'0 1px 4px rgba(0,0,0,0.1)'},
  formGroup:{marginBottom:'1rem'},
  label:{display:'block',fontSize:'0.8rem',fontWeight:600,color:'#374151',marginBottom:'0.375rem',textTransform:'uppercase',letterSpacing:'0.05em'},
  input:{width:'100%',border:'1.5px solid #e5e7eb',borderRadius:6,padding:'0.6rem 0.875rem',fontSize:'0.875rem',outline:'none',background:'#f9fafb',boxSizing:'border-box'},
  error:{color:'#dc2626',fontSize:'0.8rem',marginBottom:'0.75rem',background:'#fef2f2',padding:'0.5rem',borderRadius:6},
  btn:{width:'100%',background:'#1a6b3a',color:'#fff',border:'none',borderRadius:6,padding:'0.75rem',fontSize:'0.95rem',fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:6},
  switch:{textAlign:'center',fontSize:'0.85rem',color:'#6b7280',marginTop:'1.25rem'},
  slink:{color:'#1a6b3a',fontWeight:600},
  demo:{marginTop:'1rem',padding:'0.75rem',background:'#f0fdf4',borderRadius:6,fontSize:'0.75rem',color:'#6b7280'},
};
