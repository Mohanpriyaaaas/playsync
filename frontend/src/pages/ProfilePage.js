import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user } = useAuth();
  const initials = user?.name?.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2)||'U';

  return (
    <div style={{padding:'2rem',maxWidth:1100,margin:'0 auto'}}>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2.5rem',color:'#083520',marginBottom:'1.5rem'}}>MY PROFILE</div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 2fr',gap:'1.5rem',alignItems:'start'}}>
        <div style={{background:'#fff',borderRadius:12,border:'1.5px solid #e5e7eb',padding:'1.5rem',textAlign:'center'}}>
          <div style={{width:80,height:80,background:'#1a6b3a',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'2rem',fontWeight:700,color:'#fff',margin:'0 auto 1rem',fontFamily:"'Bebas Neue',sans-serif"}}>{initials}</div>
          <div style={{fontSize:'1.125rem',fontWeight:700,marginBottom:4}}>{user?.name}</div>
          <div style={{fontSize:'0.8rem',color:'#6b7280',marginBottom:'1rem'}}>{user?.email}</div>
          <div style={{background:'#f0fdf4',borderRadius:6,padding:'0.75rem',textAlign:'left',marginBottom:'1rem'}}>
            <div style={{fontSize:'0.7rem',color:'#1a6b3a',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:'0.5rem'}}>Skill Level</div>
            <div style={{display:'flex',gap:'0.5rem'}}>
              {['Beginner','Intermediate','Advanced'].map(s=>(
                <button key={s} style={{flex:1,padding:'0.4rem',borderRadius:4,border:'none',fontSize:'0.7rem',fontWeight:600,cursor:'pointer',background:s==='Intermediate'?'#1a6b3a':'#f3f4f6',color:s==='Intermediate'?'#fff':'#6b7280'}}>{s}</button>
              ))}
            </div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'0.5rem',textAlign:'center'}}>
            <div style={{background:'#f9fafb',borderRadius:6,padding:'0.75rem'}}><div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.75rem',color:'#083520'}}>12</div><div style={{fontSize:'0.7rem',color:'#6b7280'}}>Bookings</div></div>
            <div style={{background:'#f9fafb',borderRadius:6,padding:'0.75rem'}}><div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.75rem',color:'#083520'}}>5</div><div style={{fontSize:'0.7rem',color:'#6b7280'}}>Sessions</div></div>
          </div>
        </div>
        <div>
          <div style={{background:'#fff',borderRadius:12,border:'1.5px solid #e5e7eb',padding:'1.5rem',marginBottom:'1.5rem'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.25rem',paddingBottom:'1rem',borderBottom:'1.5px solid #f3f4f6'}}>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.5rem',color:'#083520'}}>PERSONAL INFO</div>
              <button style={{background:'#1a6b3a',color:'#fff',border:'none',borderRadius:6,padding:'0.4rem 0.875rem',fontSize:'0.8rem',cursor:'pointer',display:'flex',alignItems:'center',gap:4}}><i className="ti ti-edit"/> Edit</button>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
              {[['Full Name',user?.name],['Email',user?.email],['Phone',user?.phone||'Not set'],['Location','Coimbatore, Tamil Nadu']].map(([l,v])=>(
                <div key={l} style={{marginBottom:'1rem'}}>
                  <div style={{fontSize:'0.8rem',fontWeight:600,color:'#374151',marginBottom:'0.375rem',textTransform:'uppercase',letterSpacing:'0.05em'}}>{l}</div>
                  <input style={{width:'100%',border:'1.5px solid #e5e7eb',borderRadius:6,padding:'0.6rem 0.875rem',fontSize:'0.875rem',background:'#f9fafb',boxSizing:'border-box'}} value={v||''} readOnly/>
                </div>
              ))}
            </div>
          </div>
          <div style={{background:'#fff',borderRadius:12,border:'1.5px solid #e5e7eb',padding:'1.5rem'}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.5rem',color:'#083520',marginBottom:'1rem'}}>NOTIFICATIONS</div>
            {[['Your booking at Coimbatore Sports Hub is confirmed.','2 hours ago','#dcfce7','#166534','ti-check'],
              ['Cricket session at RS Puram Grounds needs 3 more players. You joined!','Yesterday','#fef3c7','#92400e','ti-users']].map(([text,time,bg,color,icon])=>(
              <div key={text} style={{background:'#fff',borderRadius:8,padding:'0.875rem 1rem',border:'1.5px solid #e5e7eb',display:'flex',gap:'0.75rem',alignItems:'flex-start',marginBottom:'0.625rem'}}>
                <div style={{width:36,height:36,borderRadius:6,background:bg,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                  <i className={'ti '+icon} style={{color,fontSize:'1.125rem'}}/>
                </div>
                <div><div style={{fontSize:'0.85rem',color:'#374151',lineHeight:1.5}}>{text}</div>
                <div style={{fontSize:'0.7rem',color:'#6b7280',marginTop:2,fontFamily:'monospace'}}>{time}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
