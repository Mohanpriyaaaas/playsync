import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const nav = useNavigate();
  const initials = user?.name?.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2) || 'U';

  const handleLogout = () => { logout(); nav('/login'); };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>PLAY<span style={{color:'#fff'}}>SYNC</span></Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}><i className="ti ti-home"/> Home</Link>
        <Link to="/turfs" style={styles.link}><i className="ti ti-layout-grid"/> Turfs</Link>
        <Link to="/open-to-play" style={styles.link}><i className="ti ti-users"/> Open-to-Play</Link>
        {!isAdmin() && <Link to="/bookings" style={styles.link}><i className="ti ti-calendar"/> My Bookings</Link>}
        {!isAdmin() && <Link to="/profile" style={styles.link}><i className="ti ti-user"/> Profile</Link>}
        {isAdmin() && <Link to="/admin" style={{...styles.link,color:'#b5e550'}}><i className="ti ti-shield"/> Dashboard</Link>}
        <div style={styles.userInfo}>
          <div style={{...styles.avatar,background:isAdmin()?'#dc2626':'#1a6b3a'}}>{initials}</div>
          <span style={{color:'rgba(255,255,255,0.8)',fontSize:'0.8rem'}}>{user?.name?.split(' ')[0]}</span>
          <span style={isAdmin()?styles.adminBadge:styles.playerBadge}>{isAdmin()?'ADMIN':'PLAYER'}</span>
        </div>
        <button onClick={handleLogout} style={styles.logoutBtn}><i className="ti ti-logout"/> Logout</button>
      </div>
    </nav>
  );
}

const styles = {
  nav:{background:'#083520',padding:'0 2rem',display:'flex',alignItems:'center',justifyContent:'space-between',height:64,position:'sticky',top:0,zIndex:100},
  logo:{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2rem',color:'#b5e550',letterSpacing:2,textDecoration:'none'},
  links:{display:'flex',gap:'0.25rem',alignItems:'center'},
  link:{color:'rgba(255,255,255,0.7)',textDecoration:'none',fontSize:'0.875rem',fontWeight:500,padding:'0.5rem 0.875rem',borderRadius:6,transition:'all 0.15s'},
  userInfo:{display:'flex',alignItems:'center',gap:8,padding:'0 0.5rem',color:'rgba(255,255,255,0.8)'},
  avatar:{width:28,height:28,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.65rem',fontWeight:700,color:'#fff'},
  adminBadge:{fontSize:'0.65rem',fontWeight:700,padding:'2px 7px',borderRadius:99,background:'rgba(239,68,68,0.2)',color:'#fca5a5',fontFamily:'monospace'},
  playerBadge:{fontSize:'0.65rem',fontWeight:700,padding:'2px 7px',borderRadius:99,background:'rgba(181,229,80,0.2)',color:'#b5e550',fontFamily:'monospace'},
  logoutBtn:{background:'none',border:'none',color:'rgba(255,100,100,0.8)',cursor:'pointer',fontSize:'0.875rem',padding:'0.5rem',display:'flex',alignItems:'center',gap:4},
};
