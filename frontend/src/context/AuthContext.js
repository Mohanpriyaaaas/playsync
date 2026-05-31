import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);
const API = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('ps_user');
    const token = localStorage.getItem('ps_token');
    if (stored && token) {
      setUser(JSON.parse(stored));
      axios.defaults.headers.common['Authorization'] = 'Bearer ' + token;
    }
    setLoading(false);
  }, []);

  const login = async (email, password, role) => {
    const res = await axios.post(API + '/auth/login', { email, password, role });
    const d = res.data.data;
    setUser(d);
    localStorage.setItem('ps_token', d.token);
    localStorage.setItem('ps_user', JSON.stringify(d));
    axios.defaults.headers.common['Authorization'] = 'Bearer ' + d.token;
    return d;
  };

  const register = async (payload) => {
    const res = await axios.post(API + '/auth/register', payload);
    const d = res.data.data;
    setUser(d);
    localStorage.setItem('ps_token', d.token);
    localStorage.setItem('ps_user', JSON.stringify(d));
    axios.defaults.headers.common['Authorization'] = 'Bearer ' + d.token;
    return d;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ps_token');
    localStorage.removeItem('ps_user');
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout,
      isAdmin: () => user?.role === 'ADMIN',
      isPlayer: () => user?.role === 'PLAYER' }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
