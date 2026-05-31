import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { turfAPI } from '../services/api';

export default function TurfsPage() {
  const [turfs, setTurfs] = useState([]);
  const [search, setSearch] = useState('');
  const [sport, setSport] = useState('');
  const [price, setPrice] = useState('');
  const nav = useNavigate();

  useEffect(()=>{ turfAPI.getAll().then(r=>setTurfs(r.data.data||[])).catch(()=>{}); },[]);

  const filtered = turfs.filter(t=>{
    const mq=!search||t.name.toLowerCase().includes(search.toLowerCase())||t.location.toLowerCase().includes(search.toLowerCase());
    const ms=!sport||t.sportType===sport;
    let mp=true;
    if(price==='low')mp=t.price<800;
    else if(price==='mid')mp=t.price>=800&&t.price<=1500;
    else if(price==='high')mp=t.price>1500;
    return mq&&ms&&mp;
  });

  const emojis={Cricket:'🏏',Football:'⚽',Badminton:'🏸',Tennis:'🎾',Basketball:'🏀'};
  const bgs={Cricket:'#d4edda',Football:'#dbeafe',Badminton:'#fef3c7',Tennis:'#fce7f3',Basketball:'#fff7ed'};

  return (
    <div style={{padding:'2rem',maxWidth:1100,margin:'0 auto'}}>
      <div style={{marginBottom:'1.5rem'}}>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2.5rem',color:'#083520'}}>BROWSE TURFS</div>
        <p style={{color:'#6b7280',fontSize:'0.9rem'}}>Find and book the perfect turf in Coimbatore</p>
      </div>
      <div style={{display:'flex',gap:'0.75rem',background:'#fff',padding:'0.875rem',borderRadius:12,border:'1.5px solid #e5e7eb',marginBottom:'2rem',flexWrap:'wrap',alignItems:'center'}}>
        <input style={inp} placeholder="Search turfs..." value={search} onChange={e=>setSearch(e.target.value)}/>
        <select style={inp} value={sport} onChange={e=>setSport(e.target.value)}>
          <option value="">All Sports</option>
          {['Cricket','Football','Badminton','Tennis','Basketball'].map(s=><option key={s}>{s}</option>)}
        </select>
        <select style={inp} value={price} onChange={e=>setPrice(e.target.value)}>
          <option value="">Any Price</option>
          <option value="low">Under ₹800/hr</option>
          <option value="mid">₹800–1500/hr</option>
          <option value="high">Above ₹1500/hr</option>
        </select>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:'1.25rem'}}>
        {filtered.map(t=>(
          <div key={t.id} style={{background:'#fff',borderRadius:12,overflow:'hidden',border:'1.5px solid #e5e7eb',cursor:'pointer'}} onClick={()=>nav('/turfs/'+t.id)}>
            <div style={{height:160,background:bgs[t.sportType]||'#f3f4f6',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'4rem',position:'relative'}}>
              {emojis[t.sportType]||'🏟️'}
              <span style={sTag}>{t.sportType?.toUpperCase()}</span>
              <span style={pTag}>₹{t.price}/hr</span>
            </div>
            <div style={{padding:'1rem'}}>
              <div style={{fontWeight:700,marginBottom:4}}>{t.name}</div>
              <div style={{fontSize:'0.8rem',color:'#6b7280',marginBottom:'0.75rem'}}><i className="ti ti-map-pin"/> {t.location}</div>
              <div style={{fontSize:'0.75rem',color:'#1a6b3a',fontWeight:600}}>{t.totalSlotsPerDay||12} slots available</div>
            </div>
          </div>
        ))}
        {filtered.length===0&&<p style={{color:'#6b7280',gridColumn:'1/-1',textAlign:'center',padding:'3rem'}}>No turfs found.</p>}
      </div>
    </div>
  );
}
const inp={border:'1.5px solid #e5e7eb',borderRadius:6,padding:'0.55rem 0.875rem',fontSize:'0.875rem',outline:'none',background:'#f9fafb'};
const sTag={position:'absolute',top:10,left:10,background:'#083520',color:'#b5e550',fontSize:'0.7rem',fontWeight:700,padding:'4px 10px',borderRadius:99,fontFamily:'monospace'};
const pTag={position:'absolute',top:10,right:10,background:'#b5e550',color:'#083520',fontSize:'0.8rem',fontWeight:700,padding:'4px 10px',borderRadius:99,fontFamily:'monospace'};
