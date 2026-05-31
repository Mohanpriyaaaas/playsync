import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { turfAPI, otpAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const [turfs, setTurfs] = useState([]);
  const [events, setEvents] = useState([]);
  const { user } = useAuth();
  const nav = useNavigate();

  useEffect(()=>{
    turfAPI.getAll().then(r=>setTurfs(r.data.data?.slice(0,3)||[])).catch(()=>{});
    otpAPI.getAll().then(r=>setEvents(r.data.data?.slice(0,3)||[])).catch(()=>{});
  },[]);

  return (
    <div style={{padding:'2rem',maxWidth:1100,margin:'0 auto'}}>
      <div style={hero}>
        <div style={{position:'absolute',inset:0,opacity:0.06,backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 40px,#fff 40px,#fff 41px),repeating-linear-gradient(90deg,transparent,transparent 40px,#fff 40px,#fff 41px)'}}/>
        <div style={{position:'absolute',right:-60,top:-60,width:320,height:320,background:'#1a6b3a',borderRadius:'50%',opacity:0.2}}/>
        <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'4rem',color:'#fff',lineHeight:1,position:'relative'}}>
          BOOK YOUR<br/><span style={{color:'#b5e550'}}>PERFECT TURF</span>
        </h1>
        <p style={{color:'rgba(255,255,255,0.65)',fontSize:'1.1rem',margin:'1rem 0 2rem',maxWidth:500,position:'relative',lineHeight:1.6}}>
          Find premium sports turfs across Coimbatore and connect with players through Open-to-Play matchmaking.
        </p>
        <div style={{display:'flex',gap:'1rem',position:'relative',flexWrap:'wrap'}}>
          <button onClick={()=>nav('/turfs')} style={btnPrimary}><i className="ti ti-search"/> Find a Turf</button>
          <button onClick={()=>nav('/open-to-play')} style={btnOutline}><i className="ti ti-users"/> Join a Game</button>
        </div>
      </div>

      <div style={sectionHeader}>
        <div style={sectionTitle}>FEATURED TURFS</div>
        <span style={sectionLink} onClick={()=>nav('/turfs')}>View all →</span>
      </div>
      <div style={grid}>
        {turfs.map(t=><TurfCard key={t.id} turf={t} onClick={()=>nav('/turfs/'+t.id)}/>)}
        {turfs.length===0&&<p style={{color:'#6b7280'}}>Loading turfs...</p>}
      </div>

      <div style={sectionHeader}>
        <div style={sectionTitle}>OPEN TO PLAY <span style={{color:'#1a6b3a',fontSize:'1.1rem'}}>— JOIN A GAME</span></div>
        <span style={sectionLink} onClick={()=>nav('/open-to-play')}>View all →</span>
      </div>
      <div style={grid}>
        {events.map(e=><OTPCard key={e.id} event={e}/>)}
        {events.length===0&&<p style={{color:'#6b7280'}}>Loading events...</p>}
      </div>
    </div>
  );
}

function TurfCard({turf,onClick}){
  const emojis={Cricket:'🏏',Football:'⚽',Badminton:'🏸',Tennis:'🎾',Basketball:'🏀'};
  const bgs={Cricket:'#d4edda',Football:'#dbeafe',Badminton:'#fef3c7',Tennis:'#fce7f3',Basketball:'#fff7ed'};
  return(
    <div style={cardStyle} onClick={onClick}>
      <div style={{height:160,background:bgs[turf.sportType]||'#f3f4f6',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'4rem',position:'relative'}}>
        {emojis[turf.sportType]||'🏟️'}
        <span style={sportTag}>{turf.sportType?.toUpperCase()}</span>
        <span style={priceTag}>₹{turf.price}/hr</span>
      </div>
      <div style={{padding:'1rem'}}>
        <div style={{fontWeight:700,marginBottom:4}}>{turf.name}</div>
        <div style={{fontSize:'0.8rem',color:'#6b7280',marginBottom:'0.75rem'}}><i className="ti ti-map-pin"/> {turf.location}</div>
        <div style={{fontSize:'0.75rem',color:'#1a6b3a',fontWeight:600}}>{turf.totalSlotsPerDay||12} slots available</div>
      </div>
    </div>
  );
}

function OTPCard({event}){
  const pct=Math.round((event.currentPlayers/event.maxPlayers)*100);
  const statusColor={OPEN:'#dcfce7',CLOSING:'#fef3c7',FULL:'#fee2e2'};
  const statusTextColor={OPEN:'#166534',CLOSING:'#92400e',FULL:'#991b1b'};
  return(
    <div style={cardStyle}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'0.75rem'}}>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.5rem',color:'#083520'}}>{event.sportType?.toUpperCase()}</div>
        <span style={{fontSize:'0.7rem',fontWeight:700,padding:'4px 10px',borderRadius:99,background:statusColor[event.status]||'#dcfce7',color:statusTextColor[event.status]||'#166534',fontFamily:'monospace'}}>{event.status}</span>
      </div>
      <div style={{fontSize:'0.8rem',color:'#6b7280',marginBottom:'0.75rem'}}>{event.turf?.name}</div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'0.5rem',marginBottom:'1rem',fontSize:'0.8rem'}}>
        <div><div style={{color:'#6b7280'}}>Date</div><div style={{fontWeight:600}}>{event.eventDate}</div></div>
        <div><div style={{color:'#6b7280'}}>Time</div><div style={{fontWeight:600}}>{event.startTime}–{event.endTime}</div></div>
      </div>
      <div style={{height:8,background:'#e5e7eb',borderRadius:99,overflow:'hidden',marginBottom:'0.5rem'}}>
        <div style={{height:'100%',borderRadius:99,background:pct>=100?'#dc2626':pct>=80?'#d97706':'#1a6b3a',width:pct+'%'}}/>
      </div>
      <div style={{fontSize:'0.75rem',color:'#6b7280'}}><strong>{event.currentPlayers}</strong>/{event.maxPlayers} players</div>
    </div>
  );
}

const hero={background:'#083520',borderRadius:12,padding:'3.5rem 3rem',position:'relative',overflow:'hidden',marginBottom:'2rem'};
const btnPrimary={background:'#b5e550',color:'#083520',border:'none',borderRadius:6,padding:'0.6rem 1.25rem',fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',gap:6};
const btnOutline={background:'transparent',color:'#fff',border:'1.5px solid rgba(255,255,255,0.3)',borderRadius:6,padding:'0.6rem 1.25rem',fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',gap:6};
const sectionHeader={display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:'1.25rem'};
const sectionTitle={fontFamily:"'Bebas Neue',sans-serif",fontSize:'2rem',color:'#083520',letterSpacing:1};
const sectionLink={fontSize:'0.8rem',color:'#1a6b3a',fontWeight:600,cursor:'pointer'};
const grid={display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:'1.25rem',marginBottom:'2.5rem'};
const cardStyle={background:'#fff',borderRadius:12,overflow:'hidden',border:'1.5px solid #e5e7eb',cursor:'pointer',padding:0};
const sportTag={position:'absolute',top:10,left:10,background:'#083520',color:'#b5e550',fontSize:'0.7rem',fontWeight:700,padding:'4px 10px',borderRadius:99,fontFamily:'monospace'};
const priceTag={position:'absolute',top:10,right:10,background:'#b5e550',color:'#083520',fontSize:'0.8rem',fontWeight:700,padding:'4px 10px',borderRadius:99,fontFamily:'monospace'};
