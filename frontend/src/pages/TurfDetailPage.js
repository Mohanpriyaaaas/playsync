import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { turfAPI, bookingAPI } from '../services/api';

export default function TurfDetailPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const [turf, setTurf] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [msg, setMsg] = useState('');
  const slots=['6:00–7:00','7:00–8:00','8:00–9:00','9:00–10:00','10:00–11:00','11:00–12:00','14:00–15:00','15:00–16:00','16:00–17:00','17:00–18:00','18:00–19:00','19:00–20:00'];
  const booked=[1,4,7];
  const emojis={Cricket:'🏏',Football:'⚽',Badminton:'🏸',Tennis:'🎾',Basketball:'🏀'};
  const bgs={Cricket:'#d4edda',Football:'#dbeafe',Badminton:'#fef3c7',Tennis:'#fce7f3',Basketball:'#fff7ed'};

  useEffect(()=>{ turfAPI.getById(id).then(r=>setTurf(r.data.data)).catch(()=>{}); },[id]);

  const confirmBooking = () => {
    if(!selectedSlot){setMsg('Please select a time slot.');return;}
    setMsg('Booking confirmed! Check your email. ✅');
    setSelectedSlot(null);
  };

  if(!turf) return <div style={{padding:'2rem',textAlign:'center',color:'#6b7280'}}>Loading...</div>;

  return (
    <div style={{padding:'2rem',maxWidth:1100,margin:'0 auto'}}>
      <div style={{display:'flex',alignItems:'center',gap:'1rem',marginBottom:'1.5rem'}}>
        <button onClick={()=>nav('/turfs')} style={{background:'#f3f4f6',border:'none',borderRadius:6,padding:'0.4rem 0.875rem',cursor:'pointer',display:'flex',alignItems:'center',gap:4}}>
          <i className="ti ti-arrow-left"/> Back
        </button>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2rem',color:'#083520'}}>{turf.name}</div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.5rem',alignItems:'start'}}>
        <div>
          <div style={{height:240,background:bgs[turf.sportType]||'#f3f4f6',borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'6rem',marginBottom:'1rem'}}>
            {emojis[turf.sportType]||'🏟️'}
          </div>
          <div style={{background:'#fff',borderRadius:12,border:'1.5px solid #e5e7eb',padding:'1.5rem'}}>
            <div style={{display:'flex',flexWrap:'wrap',gap:'1rem',marginBottom:'1rem'}}>
              {[['Sport',turf.sportType],['Location',turf.location],['Price','₹'+turf.price+'/hr']].map(([l,v])=>(
                <div key={l}><div style={{fontSize:'0.7rem',color:'#6b7280',textTransform:'uppercase',letterSpacing:'0.05em'}}>{l}</div>
                <div style={{fontWeight:600,color:l==='Price'?'#1a6b3a':'#111827'}}>{v}</div></div>
              ))}
            </div>
            <p style={{fontSize:'0.875rem',color:'#374151',lineHeight:1.6}}>{turf.description||'Premium '+turf.sportType+' facility with floodlights, changing rooms, and parking.'}</p>
          </div>
        </div>
        <div style={{background:'#fff',borderRadius:12,border:'1.5px solid #e5e7eb',padding:'1.5rem'}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.5rem',color:'#083520',marginBottom:'1.25rem',paddingBottom:'1rem',borderBottom:'1.5px solid #f3f4f6'}}>BOOK A SLOT</div>
          <div style={{marginBottom:'1rem'}}><label style={lbl}>Select Date</label>
            <input style={inputS} type="date" min={new Date().toISOString().split('T')[0]}/></div>
          <label style={lbl}>Available Slots</label>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(100px,1fr))',gap:'0.5rem',marginTop:'0.5rem',marginBottom:'1rem'}}>
            {slots.map((s,i)=>(
              <button key={i} onClick={()=>!booked.includes(i)&&setSelectedSlot(s)}
                style={{padding:'0.5rem',borderRadius:6,border:'1.5px solid '+(booked.includes(i)?'#e5e7eb':selectedSlot===s?'#1a6b3a':'#e5e7eb'),
                  fontSize:'0.75rem',fontWeight:600,cursor:booked.includes(i)?'not-allowed':'pointer',fontFamily:'monospace',
                  background:booked.includes(i)?'#f3f4f6':selectedSlot===s?'#1a6b3a':'#fff',
                  color:booked.includes(i)?'#d1d5db':selectedSlot===s?'#fff':'#111827',
                  textDecoration:booked.includes(i)?'line-through':'none'}}>
                {s}
              </button>
            ))}
          </div>
          {selectedSlot&&<div style={{background:'#f0fdf4',borderRadius:6,padding:'0.875rem',border:'1px solid #bbf7d0',marginBottom:'1rem'}}>
            <div style={{fontSize:'0.8rem',color:'#1a6b3a',fontWeight:700,marginBottom:4}}>SELECTED SLOT</div>
            <div style={{fontWeight:600}}>{selectedSlot}</div>
            <div style={{color:'#374151'}}>Total: ₹{turf.price}</div>
          </div>}
          {msg&&<div style={{padding:'0.5rem',background:'#f0fdf4',borderRadius:6,color:'#166534',fontSize:'0.85rem',marginBottom:'0.75rem'}}>{msg}</div>}
          <button onClick={confirmBooking} style={{width:'100%',background:'#1a6b3a',color:'#fff',border:'none',borderRadius:6,padding:'0.75rem',fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:6}}>
            <i className="ti ti-calendar-check"/> Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
}
const lbl={display:'block',fontSize:'0.8rem',fontWeight:600,color:'#374151',marginBottom:'0.375rem',textTransform:'uppercase',letterSpacing:'0.05em'};
const inputS={width:'100%',border:'1.5px solid #e5e7eb',borderRadius:6,padding:'0.6rem 0.875rem',fontSize:'0.875rem',outline:'none',background:'#f9fafb',boxSizing:'border-box'};
