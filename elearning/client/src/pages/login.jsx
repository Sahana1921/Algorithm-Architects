import React, { useState } from 'react';
import API, { setToken } from '../services/api';

export default function Login({ onLogin }) {
  const [email,setEmail]=useState(''); const [pwd,setPwd]=useState('');
  async function login(){
    const { data } = await API.post('/auth/login', { email, password: pwd });
    setToken(data.token); onLogin(data.user, data.token);
  }
  async function guest(){
    const { data } = await API.post('/auth/guest', { username: 'Guest' + Date.now()%1000 });
    setToken(data.token); onLogin(data.user, data.token);
  }
  return (<div>
    <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
    <input placeholder="password" type="password" value={pwd} onChange={e=>setPwd(e.target.value)} />
    <button onClick={login}>Login</button>
    <button onClick={guest}>Continue as Guest</button>
  </div>);
}
