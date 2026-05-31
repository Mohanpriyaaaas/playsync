import React, { useEffect, useState } from 'react';
import { otpAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function OpenToPlayPage() {
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState('');
  const [joined, setJoined] = useState(new Set());
  const { isAdmin } = useAuth();

  useEffect(()=>{ reload(); },[]);

  const reload = () => otpAPI.getAll().then(r=>setEvents(r.data.data||[])).catch(()=>{});

  const handleJoin = async (id) => {
    try { await otpAPI.join(id); setJoined(prev=>new Set([...prev,id])); reload(); }
    catch(e){ alert(e.response?.data?.message||'Could not join'); }
  };
  const handleLeave = async (id) => {
    try { await otpAPI.leave(id); setJoined(prev=>{const s=new Set(prev);s.delete(id);return s;}); reload(); }
    catch(e){ alert('Could not leave'); }
  };

  const filtered = filter ? events.filter(e=>e.sportType===filter) : events;
  const statusColor={OPEN:'#dcfce7',CLOSING:'#fef3c7',FULL:'#fee2e2'};
  const statusText={OPEN:'#166534',CLOSING:'#92400e',FULL:'#991b1b'};
  const borderColor={Cricket:'#22c55e',Football:'#3b82f6',Badminton:'#f59e0b',Tennis:'#ef4444'};

  return (
    <div style={{padding:'2rem',maxWidth:1100,margin:'0 auto'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:'1.5rem'}}>
        <div>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2.5rem',color:'#083520',lineHeight:1}}>OPEN TO PLAY</div>
          <p style={{color:'#6b7280',fontSize:'0.9rem',marginTop:4}}>Find teammates and join public sports sessions</p>
        </div>
        <select style={{border:'1.5px solid #e5e7eb',borderRadius:6,padding:'0.55rem 0.875rem',fontSize:'0.875rem',outline:'none',background:'#f9fafb'}}
          value={filter} onChange={e=>setFilter(e.target.value)}>
          <option value="">All Sports</option>
          {['Cricket','Football','Badminton','Tennis'].map(s=><option key={s}>{s}</option>)}
        </select>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:'1.25rem'}}>
        {filtered.map(ev=>{
          const pct=Math.round((ev.currentPlayers/ev.maxPlayers)*100);
          const isJoined=joined.has(ev.id);
          const canJoin=ev.status!=='FULL'&&!isJoined;
          return(
            <div key={ev.id} style={{background:'#fff',borderRadius:12,padding:'1.25rem',border:'1.5px solid #e5e7eb',position:'relative',borderLeft:'4px solid '+(borderColor[ev.sportType]||'#22c55e')}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:'0.75rem'}}>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.5rem',color:'#083520'}}>{ev.sportType?.toUpperCase()}</div>
                <span style={{fontSize:'0.7rem',fontWeight:700,padding:'4px 10px',borderRadius:99,background:statusColor[ev.status]||'#dcfce7',color:statusText[ev.status]||'#166534',fontFamily:'monospace'}}>{ev.status}</span>
              </div>
              <div style={{fontSize:'0.8rem',color:'#6b7280',marginBottom:'0.75rem'}}>{ev.turf?.name}</div>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'0.5rem',marginBottom:'1rem',fontSize:'0.8rem'}}>
                <div><div style={{color:'#6b7280'}}>Date</div><div style={{fontWeight:600}}>{ev.eventDate}</div></div>
                <div><div style={{color:'#6b7280'}}>Time</div><div style={{fontWeight:600}}>{ev.startTime}–{ev.endTime}</div></div>
              </div>
              <div style={{fontSize:'0.8rem',color:'#6b7280',marginBottom:'0.75rem'}}>{ev.description}</div>
              <div style={{height:8,background:'#e5e7eb',borderRadius:99,overflow:'hidden',marginBottom:'0.5rem'}}>
                <div style={{height:'100%',borderRadius:99,background:pct>=100?'#dc2626':pct>=80?'#d97706':'#1a6b3a',width:pct+'%',transition:'width 0.5s'}}/>
              </div>
              <div style={{fontSize:'0.75rem',color:'#6b7280',marginBottom:'1rem',display:'flex',justifyContent:'space-between'}}>
                <span><strong>{ev.currentPlayers}</strong>/{ev.maxPlayers} players</span>
                <span>{ev.maxPlayers-ev.currentPlayers} spots left</span>
              </div>
              {isJoined?(
                <div style={{display:'flex',gap:'0.5rem'}}>
                  <button style={{flex:1,...greenBtn}} onClick={()=>alert('Team chat coming soon!')}>
                    <i className="ti ti-message"/> Team Chat
                  </button>
                  <button style={dangerBtn} onClick={()=>handleLeave(ev.id)}>
                    <i className="ti ti-logout"/> Leave
                  </button>
                </div>
              ):canJoin?(
                <button style={{width:'100%',...greenBtn}} onClick={()=>handleJoin(ev.id)}>
                  <i className="ti ti-users"/> Join Session
                </button>
              ):(
                <button style={{width:'100%',background:'#f3f4f6',color:'#9ca3af',border:'none',borderRadius:6,padding:'0.4rem 0.875rem',fontSize:'0.8rem',cursor:'not-allowed'}}>Session Full</button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
const greenBtn={background:'#1a6b3a',color:'#fff',border:'none',borderRadius:6,padding:'0.4rem 0.875rem',fontSize:'0.8rem',fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:4};
const dangerBtn={background:'#fef2f2',color:'#dc2626',border:'1px solid #fca5a5',borderRadius:6,padding:'0.4rem 0.875rem',fontSize:'0.8rem',fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',gap:4};
