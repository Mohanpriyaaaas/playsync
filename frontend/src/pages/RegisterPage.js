import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const [form, setForm] = useState({ name:'',email:'',password:'',phone:'',role:'PLAYER',preferredSport:'',skillLevel:'BEGINNER'});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const nav = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    if(form.password.length < 6){setError('Password must be at least 6 characters');return;}
    setLoading(true); setError('');
    try { await register(form); nav('/'); }
    catch (err) { setError(err.response?.data?.message || 'Registration failed'); }
    setLoading(false);
  };

  const S2 = {page:{minHeight:'100vh',background:'#083520',display:'flex',alignItems:'center',justifyContent:'center',position:'relative'},
    card:{background:'#fff',borderRadius:12,padding:'2.5rem',width:480,maxWidth:'95vw',position:'relative',zIndex:1,boxShadow:'0 24px 64px rgba(0,0,0,0.3)'},
    logo:{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2.25rem',color:'#083520',letterSpacing:2},
    title:{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.75rem',color:'#083520',margin:'0.25rem 0'},
    sub:{fontSize:'0.85rem',color:'#6b7280',marginBottom:'1.5rem'},
    row:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'},
    label:{display:'block',fontSize:'0.8rem',fontWeight:600,color:'#374151',marginBottom:'0.375rem',textTransform:'uppercase',letterSpacing:'0.05em'},
    input:{width:'100%',border:'1.5px solid #e5e7eb',borderRadius:6,padding:'0.6rem 0.875rem',fontSize:'0.875rem',outline:'none',background:'#f9fafb',boxSizing:'border-box'},
    btn:{width:'100%',background:'#1a6b3a',color:'#fff',border:'none',borderRadius:6,padding:'0.75rem',fontSize:'0.95rem',fontWeight:600,cursor:'pointer',marginTop:'0.5rem'},
    error:{color:'#dc2626',fontSize:'0.8rem',marginBottom:'0.75rem',background:'#fef2f2',padding:'0.5rem',borderRadius:6},
  };

  return (
    <div style={S2.page}>
      <div style={{position:'absolute',left:-120,bottom:-120,width:400,height:400,background:'#1a6b3a',borderRadius:'50%',opacity:0.15}}/>
      <div style={S2.card}>
        <div style={S2.logo}>PLAY<span style={{color:'#1a6b3a'}}>SYNC</span></div>
        <h2 style={S2.title}>CREATE ACCOUNT</h2>
        <p style={S2.sub}>Join players across Coimbatore</p>
        <div style={{display:'flex',background:'#f3f4f6',borderRadius:6,padding:4,marginBottom:'1.5rem',gap:4}}>
          {['PLAYER','ADMIN'].map(r=>(
            <button key={r} onClick={()=>setForm({...form,role:r})}
              style={{flex:1,padding:'0.5rem',borderRadius:4,border:'none',fontSize:'0.8rem',fontWeight:600,cursor:'pointer',
                color:form.role===r?'#083520':'#6b7280',background:form.role===r?'#fff':'transparent'}}>
              <i className={r==='ADMIN'?'ti ti-shield':'ti ti-user'}/> {r}
            </button>
          ))}
        </div>
        <form onSubmit={handle}>
          <div style={S2.row}>
            <div style={{marginBottom:'1rem'}}><label style={S2.label}>Full Name</label>
              <input style={S2.input} value={form.name} placeholder="Your name" onChange={e=>setForm({...form,name:e.target.value})} required/></div>
            <div style={{marginBottom:'1rem'}}><label style={S2.label}>Phone</label>
              <input style={S2.input} value={form.phone} placeholder="+91 99999 00000" onChange={e=>setForm({...form,phone:e.target.value})}/></div>
          </div>
          <div style={{marginBottom:'1rem'}}><label style={S2.label}>Email</label>
            <input style={S2.input} type="email" value={form.email} placeholder="you@email.com" onChange={e=>setForm({...form,email:e.target.value})} required/></div>
          <div style={{marginBottom:'1rem'}}><label style={S2.label}>Password</label>
            <input style={S2.input} type="password" value={form.password} placeholder="Min 6 characters" onChange={e=>setForm({...form,password:e.target.value})} required/></div>
          {form.role==='PLAYER' && (
            <div style={S2.row}>
              <div style={{marginBottom:'1rem'}}><label style={S2.label}>Preferred Sport</label>
                <select style={S2.input} value={form.preferredSport} onChange={e=>setForm({...form,preferredSport:e.target.value})}>
                  <option value="">Select</option>
                  {['Cricket','Football','Badminton','Tennis','Basketball'].map(s=><option key={s}>{s}</option>)}
                </select></div>
              <div style={{marginBottom:'1rem'}}><label style={S2.label}>Skill Level</label>
                <select style={S2.input} value={form.skillLevel} onChange={e=>setForm({...form,skillLevel:e.target.value})}>
                  {['BEGINNER','INTERMEDIATE','ADVANCED'].map(s=><option key={s} value={s}>{s}</option>)}
                </select></div>
            </div>
          )}
          {error && <div style={S2.error}>{error}</div>}
          <button type="submit" style={S2.btn} disabled={loading}>
            {loading?'Creating account...':'Create Account'}
          </button>
        </form>
        <p style={{textAlign:'center',fontSize:'0.85rem',color:'#6b7280',marginTop:'1.25rem'}}>
          Already have an account? <Link to="/login" style={{color:'#1a6b3a',fontWeight:600}}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
