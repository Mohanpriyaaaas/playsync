import React, { useEffect, useState } from 'react';
import { bookingAPI } from '../services/api';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [tab, setTab] = useState('upcoming');

  useEffect(()=>{ bookingAPI.myBookings().then(r=>setBookings(r.data.data||[])).catch(()=>{}); },[]);

  const upcoming = bookings.filter(b=>b.status!=='CANCELLED'&&new Date(b.bookingDate)>new Date()-7*86400000);
  const past = bookings.filter(b=>b.status==='CANCELLED'||new Date(b.bookingDate)<=new Date()-7*86400000);
  const statusColor={CONFIRMED:'#dcfce7',PENDING:'#fef3c7',CANCELLED:'#fee2e2'};
  const statusTextColor={CONFIRMED:'#166534',PENDING:'#92400e',CANCELLED:'#991b1b'};

  const handleCancel = async (id) => {
    try { await bookingAPI.cancel(id); bookingAPI.myBookings().then(r=>setBookings(r.data.data||[])).catch(()=>{}); }
    catch(e){ alert('Could not cancel'); }
  };

  return (
    <div style={{padding:'2rem',maxWidth:1100,margin:'0 auto'}}>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2.5rem',color:'#083520',marginBottom:'1.5rem'}}>MY BOOKINGS</div>
      <div style={{display:'flex',borderBottom:'2px solid #e5e7eb',marginBottom:'1.5rem'}}>
        {['upcoming','past'].map(t=>(
          <div key={t} onClick={()=>setTab(t)} style={{padding:'0.75rem 1.25rem',fontSize:'0.875rem',fontWeight:600,cursor:'pointer',color:tab===t?'#1a6b3a':'#6b7280',borderBottom:tab===t?'2px solid #1a6b3a':'2px solid transparent',marginBottom:-2,textTransform:'capitalize'}}>{t}</div>
        ))}
      </div>
      <div style={{background:'#fff',borderRadius:12,border:'1.5px solid #e5e7eb',overflow:'hidden'}}>
        <table style={{width:'100%',borderCollapse:'collapse'}}>
          <thead>
            <tr style={{background:'#f9fafb'}}>
              {['Turf','Sport','Date','Amount','Status','Actions'].map(h=>(
                <th key={h} style={{textAlign:'left',padding:'0.75rem 1.25rem',fontSize:'0.75rem',fontWeight:700,color:'#6b7280',textTransform:'uppercase',borderBottom:'1.5px solid #e5e7eb'}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(tab==='upcoming'?upcoming:past).map(b=>(
              <tr key={b.id} style={{borderBottom:'1px solid #f3f4f6'}}>
                <td style={td}><strong>{b.slot?.turf?.name}</strong></td>
                <td style={td}>{b.slot?.turf?.sportType}</td>
                <td style={td}>{b.slot?.date}<br/><span style={{fontSize:'0.75rem',color:'#6b7280'}}>{b.slot?.startTime}–{b.slot?.endTime}</span></td>
                <td style={td}>₹{b.totalAmount}</td>
                <td style={td}><span style={{fontSize:'0.7rem',fontWeight:700,padding:'3px 8px',borderRadius:99,background:statusColor[b.status]||'#f3f4f6',color:statusTextColor[b.status]||'#374151',fontFamily:'monospace'}}>{b.status}</span></td>
                <td style={td}>{tab==='upcoming'&&b.status!=='CANCELLED'&&(
                  <button onClick={()=>handleCancel(b.id)} style={{background:'#fef2f2',color:'#dc2626',border:'1px solid #fca5a5',borderRadius:6,padding:'0.4rem 0.875rem',fontSize:'0.8rem',cursor:'pointer'}}>Cancel</button>
                )}</td>
              </tr>
            ))}
            {(tab==='upcoming'?upcoming:past).length===0&&(
              <tr><td colSpan={6} style={{textAlign:'center',padding:'3rem',color:'#6b7280'}}>No bookings found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
const td={padding:'0.875rem 1.25rem',fontSize:'0.875rem'};
