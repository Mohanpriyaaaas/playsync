import React, { useEffect, useState } from 'react';
import { turfAPI, bookingAPI, otpAPI } from '../services/api';

export default function AdminDashboard() {
  const [tab, setTab] = useState('bookings');
  const [bookings, setBookings] = useState([]);
  const [turfs, setTurfs] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(()=>{
    bookingAPI.allBookings().then(r=>setBookings(r.data.data||[])).catch(()=>{});
    turfAPI.getAll().then(r=>setTurfs(r.data.data||[])).catch(()=>{});
    otpAPI.getAll().then(r=>setEvents(r.data.data||[])).catch(()=>{});
  },[]);

  const stats = [
    {label:'Total Bookings',value:bookings.length,icon:'ti-calendar',bg:'#fef3c7',color:'#d97706'},
    {label:'Turfs Listed',value:turfs.length,icon:'ti-building',bg:'#eff6ff',color:'#2563eb'},
    {label:'Revenue',value:'₹'+bookings.reduce((a,b)=>a+(b.totalAmount||0),0).toLocaleString(),icon:'ti-currency-rupee',bg:'#f0fdf4',color:'#1a6b3a'},
    {label:'Active OTP Events',value:events.filter(e=>e.status!=='CLOSED').length,icon:'ti-trophy',bg:'#fdf4ff',color:'#9333ea'},
    {label:'Total Users',value:'1,248',icon:'ti-users',bg:'#f0fdf4',color:'#1a6b3a'},
    {label:'Most Popular',value:'Cricket',icon:'ti-ball-football',bg:'#fff7ed',color:'#ea580c'},
  ];

  const statusColor={CONFIRMED:'#dcfce7',PENDING:'#fef3c7',CANCELLED:'#fee2e2'};
  const statusText={CONFIRMED:'#166534',PENDING:'#92400e',CANCELLED:'#991b1b'};

  const handleApprove = async (id) => {
    try { await bookingAPI.updateStatus(id,'CONFIRMED'); bookingAPI.allBookings().then(r=>setBookings(r.data.data||[])).catch(()=>{}); }
    catch(e){}
  };
  const handleReject = async (id) => {
    try { await bookingAPI.updateStatus(id,'CANCELLED'); bookingAPI.allBookings().then(r=>setBookings(r.data.data||[])).catch(()=>{}); }
    catch(e){}
  };
  const handleDeleteTurf = async (id) => {
    if(!window.confirm('Delete this turf?')) return;
    try { await turfAPI.delete(id); turfAPI.getAll().then(r=>setTurfs(r.data.data||[])).catch(()=>{}); }
    catch(e){}
  };
  const handleCloseEvent = async (id) => {
    try { await otpAPI.close(id); otpAPI.getAll().then(r=>setEvents(r.data.data||[])).catch(()=>{}); }
    catch(e){}
  };

  const borderColor={Cricket:'#22c55e',Football:'#3b82f6',Badminton:'#f59e0b',Tennis:'#ef4444'};

  return (
    <div style={{padding:'2rem',maxWidth:1100,margin:'0 auto'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem'}}>
        <div>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2.5rem',color:'#083520',lineHeight:1}}>ADMIN DASHBOARD</div>
          <p style={{color:'#6b7280',fontSize:'0.85rem'}}>Welcome back, Admin. Here's today's overview.</p>
        </div>
        <div style={{display:'flex',gap:'0.75rem'}}>
          <button onClick={()=>setTab('create-otp')} style={outlineBtn}><i className="ti ti-plus"/> New OTP Event</button>
          <button onClick={()=>setTab('add-turf')} style={grassBtn}><i className="ti ti-building"/> Add Turf</button>
        </div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:'1rem',marginBottom:'2rem'}}>
        {stats.map(s=>(
          <div key={s.label} style={{background:'#fff',borderRadius:12,padding:'1.25rem',border:'1.5px solid #e5e7eb'}}>
            <div style={{width:40,height:40,borderRadius:8,background:s.bg,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'0.75rem'}}>
              <i className={'ti '+s.icon} style={{color:s.color,fontSize:'1.25rem'}}/>
            </div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2.25rem',color:'#083520',lineHeight:1}}>{s.value}</div>
            <div style={{fontSize:'0.75rem',color:'#6b7280',fontWeight:500,marginTop:2,textTransform:'uppercase',letterSpacing:'0.04em'}}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{display:'flex',borderBottom:'2px solid #e5e7eb',marginBottom:'1.5rem'}}>
        {['bookings','turfs','otp-events','add-turf','create-otp'].map(t=>(
          <div key={t} onClick={()=>setTab(t)} style={{padding:'0.75rem 1.25rem',fontSize:'0.875rem',fontWeight:600,cursor:'pointer',color:tab===t?'#1a6b3a':'#6b7280',borderBottom:tab===t?'2px solid #1a6b3a':'2px solid transparent',marginBottom:-2,whiteSpace:'nowrap',textTransform:'capitalize'}}>
            {t.replace('-',' ')}
          </div>
        ))}
      </div>

      {tab==='bookings'&&(
        <div style={{background:'#fff',borderRadius:12,border:'1.5px solid #e5e7eb',overflow:'hidden'}}>
          <div style={{padding:'1rem 1.25rem',borderBottom:'1.5px solid #e5e7eb',fontWeight:600,fontSize:'0.9rem',display:'flex',justifyContent:'space-between'}}>
            <span>All Bookings</span><span style={{fontSize:'0.8rem',color:'#6b7280'}}>Showing {bookings.length} total</span>
          </div>
          <table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead><tr style={{background:'#f9fafb'}}>
              {['User','Turf','Sport','Date','Amount','Status','Actions'].map(h=>(
                <th key={h} style={{textAlign:'left',padding:'0.75rem 1.25rem',fontSize:'0.75rem',fontWeight:700,color:'#6b7280',textTransform:'uppercase',borderBottom:'1.5px solid #e5e7eb'}}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {bookings.map(b=>(
                <tr key={b.id} style={{borderBottom:'1px solid #f3f4f6'}}>
                  <td style={td}><div style={{display:'flex',alignItems:'center',gap:8}}><div style={{width:32,height:32,borderRadius:'50%',background:'#1a6b3a',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.75rem',fontWeight:700}}>{b.user?.name?.charAt(0)}</div>{b.user?.name}</div></td>
                  <td style={td}>{b.slot?.turf?.name}</td>
                  <td style={td}>{b.slot?.turf?.sportType}</td>
                  <td style={td}>{b.slot?.date}</td>
                  <td style={td}>₹{b.totalAmount}</td>
                  <td style={td}><span style={{fontSize:'0.7rem',fontWeight:700,padding:'3px 8px',borderRadius:99,background:statusColor[b.status]||'#f3f4f6',color:statusText[b.status]||'#374151',fontFamily:'monospace'}}>{b.status}</span></td>
                  <td style={td}>{b.status==='PENDING'&&(
                    <div style={{display:'flex',gap:'0.25rem'}}>
                      <button onClick={()=>handleApprove(b.id)} style={{background:'#dcfce7',color:'#166534',border:'none',borderRadius:4,padding:'0.3rem 0.6rem',cursor:'pointer'}}><i className="ti ti-check"/></button>
                      <button onClick={()=>handleReject(b.id)} style={{background:'#fef2f2',color:'#dc2626',border:'1px solid #fca5a5',borderRadius:4,padding:'0.3rem 0.6rem',cursor:'pointer'}}><i className="ti ti-x"/></button>
                    </div>
                  )}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab==='turfs'&&(
        <div style={{background:'#fff',borderRadius:12,border:'1.5px solid #e5e7eb',overflow:'hidden'}}>
          <div style={{padding:'1rem 1.25rem',borderBottom:'1.5px solid #e5e7eb',fontWeight:600,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <span>All Turfs</span>
            <button onClick={()=>setTab('add-turf')} style={grassBtn}><i className="ti ti-plus"/> Add New</button>
          </div>
          <table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead><tr style={{background:'#f9fafb'}}>
              {['Turf Name','Sport','Location','Price/Hr','Status','Actions'].map(h=>(
                <th key={h} style={{textAlign:'left',padding:'0.75rem 1.25rem',fontSize:'0.75rem',fontWeight:700,color:'#6b7280',textTransform:'uppercase',borderBottom:'1.5px solid #e5e7eb'}}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {turfs.map(t=>(
                <tr key={t.id} style={{borderBottom:'1px solid #f3f4f6'}}>
                  <td style={td}><strong>{t.name}</strong></td>
                  <td style={td}>{t.sportType}</td>
                  <td style={td}>{t.location}</td>
                  <td style={td}>₹{t.price}</td>
                  <td style={td}><span style={{fontSize:'0.7rem',fontWeight:700,padding:'3px 8px',borderRadius:99,background:'#dcfce7',color:'#166534',fontFamily:'monospace'}}>Active</span></td>
                  <td style={td}>
                    <div style={{display:'flex',gap:'0.25rem'}}>
                      <button style={{background:'#eff6ff',color:'#2563eb',border:'none',borderRadius:4,padding:'0.3rem 0.6rem',cursor:'pointer'}}><i className="ti ti-edit"/></button>
                      <button onClick={()=>handleDeleteTurf(t.id)} style={{background:'#fef2f2',color:'#dc2626',border:'1px solid #fca5a5',borderRadius:4,padding:'0.3rem 0.6rem',cursor:'pointer'}}><i className="ti ti-trash"/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab==='otp-events'&&(
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:'1.25rem'}}>
          {events.map(ev=>{
            const pct=Math.round((ev.currentPlayers/ev.maxPlayers)*100);
            return(
              <div key={ev.id} style={{background:'#fff',borderRadius:12,padding:'1.25rem',border:'1.5px solid #e5e7eb',borderLeft:'4px solid '+(borderColor[ev.sportType]||'#22c55e')}}>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.5rem',color:'#083520',marginBottom:4}}>{ev.sportType?.toUpperCase()}</div>
                <div style={{fontSize:'0.8rem',color:'#6b7280',marginBottom:'0.75rem'}}>{ev.turf?.name}</div>
                <div style={{height:8,background:'#e5e7eb',borderRadius:99,overflow:'hidden',marginBottom:'0.5rem'}}>
                  <div style={{height:'100%',background:pct>=100?'#dc2626':pct>=80?'#d97706':'#1a6b3a',borderRadius:99,width:pct+'%'}}/>
                </div>
                <div style={{fontSize:'0.75rem',color:'#6b7280',marginBottom:'0.75rem'}}><strong>{ev.currentPlayers}</strong>/{ev.maxPlayers} players</div>
                <div style={{display:'flex',gap:'0.5rem'}}>
                  <button style={{flex:1,background:'#f0fdf4',color:'#1a6b3a',border:'none',borderRadius:6,padding:'0.4rem',fontSize:'0.8rem',cursor:'pointer'}} onClick={()=>alert('Showing participants...')}><i className="ti ti-users"/> Participants</button>
                  <button onClick={()=>handleCloseEvent(ev.id)} style={{background:'#fef2f2',color:'#dc2626',border:'1px solid #fca5a5',borderRadius:6,padding:'0.4rem 0.6rem',fontSize:'0.8rem',cursor:'pointer'}}><i className="ti ti-x"/> Close</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab==='add-turf'&&(
        <div style={{background:'#fff',borderRadius:12,border:'1.5px solid #e5e7eb',padding:'1.5rem'}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.5rem',color:'#083520',marginBottom:'1.25rem',paddingBottom:'1rem',borderBottom:'1.5px solid #f3f4f6'}}>ADD NEW TURF</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
            {[['Turf Name','text','e.g. Coimbatore Sports Arena'],['Location','text','e.g. RS Puram, Coimbatore'],['Price Per Hour (₹)','number','e.g. 1200'],['Total Slots Per Day','number','e.g. 12']].map(([l,t,p])=>(
              <div key={l} style={{marginBottom:'1rem'}}>
                <label style={lbl}>{l}</label>
                <input style={inputS} type={t} placeholder={p}/>
              </div>
            ))}
            <div style={{marginBottom:'1rem'}}>
              <label style={lbl}>Sport Type</label>
              <select style={inputS}>
                {['Cricket','Football','Badminton','Tennis','Basketball'].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            <div style={{marginBottom:'1rem'}}>
              <label style={lbl}>Image URL</label>
              <input style={inputS} placeholder="https://..."/>
            </div>
          </div>
          <div style={{marginBottom:'1rem'}}><label style={lbl}>Description</label>
            <textarea style={{...inputS,height:80,resize:'vertical'}} placeholder="Describe the turf..."/></div>
          <button style={grassBtn} onClick={()=>alert('Turf saved! (Connect backend to persist)')}><i className="ti ti-check"/> Save Turf</button>
        </div>
      )}

      {tab==='create-otp'&&(
        <div style={{background:'#fff',borderRadius:12,border:'1.5px solid #e5e7eb',padding:'1.5rem'}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.5rem',color:'#083520',marginBottom:'1.25rem',paddingBottom:'1rem',borderBottom:'1.5px solid #f3f4f6'}}>CREATE OPEN-TO-PLAY EVENT</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
            <div><label style={lbl}>Sport Type</label>
              <select style={inputS}>{['Cricket','Football','Badminton','Tennis'].map(s=><option key={s}>{s}</option>)}</select></div>
            <div><label style={lbl}>Select Turf</label>
              <select style={inputS}>{turfs.map(t=><option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
            <div><label style={lbl}>Event Date</label><input style={inputS} type="date"/></div>
            <div><label style={lbl}>Start Time</label><input style={inputS} type="time" defaultValue="18:00"/></div>
            <div><label style={lbl}>End Time</label><input style={inputS} type="time" defaultValue="20:00"/></div>
            <div><label style={lbl}>Required Players</label><input style={inputS} type="number" placeholder="e.g. 12"/></div>
          </div>
          <div style={{marginTop:'0.5rem',marginBottom:'1rem'}}><label style={lbl}>Description</label>
            <textarea style={{...inputS,height:80,resize:'vertical'}} placeholder="e.g. Friendly cricket match..."/></div>
          <button style={grassBtn} onClick={()=>alert('OTP Event created!')}><i className="ti ti-check"/> Create Event</button>
        </div>
      )}
    </div>
  );
}
const td={padding:'0.875rem 1.25rem',fontSize:'0.875rem'};
const grassBtn={background:'#1a6b3a',color:'#fff',border:'none',borderRadius:6,padding:'0.6rem 1.25rem',fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',gap:6,fontSize:'0.875rem'};
const outlineBtn={background:'transparent',color:'#374151',border:'1.5px solid #e5e7eb',borderRadius:6,padding:'0.6rem 1.25rem',fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',gap:6,fontSize:'0.875rem'};
const lbl={display:'block',fontSize:'0.8rem',fontWeight:600,color:'#374151',marginBottom:'0.375rem',textTransform:'uppercase',letterSpacing:'0.05em'};
const inputS={width:'100%',border:'1.5px solid #e5e7eb',borderRadius:6,padding:'0.6rem 0.875rem',fontSize:'0.875rem',outline:'none',background:'#f9fafb',boxSizing:'border-box'};
