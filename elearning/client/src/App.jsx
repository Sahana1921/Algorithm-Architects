import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import GameContainer from './components/GameContainer';
import { saveLocal, loadLocal } from './services/idbService';
import API, { setToken } from './services/api';

function App(){
  const [user,setUser] = useState(null);
  useEffect(()=> {
    (async()=> {
      const cached = await loadLocal('user');
      if(cached){ setUser(cached); setToken(cached.token); }
    })();
  },[]);

  async function onLogin(userObj, token){
    setUser({ ...userObj, token });
    setToken(token);
    await saveLocal('user', { ...userObj, token });
  }

  async function onScore(val){
    // simple XP: +10 for any catch (or compute if prime)
    const add = 10;
    const newXp = (user.xp || 0) + add;
    // save locally
    await saveLocal('progress_'+user.id, { xp: newXp });
    // optimistically update UI
    setUser(s=>({ ...s, xp: newXp }));
    // if online, sync
    if(navigator.onLine){
      await API.post('/progress/save', { xp: newXp }, { headers: { Authorization: `Bearer ${user.token}` }});
    }
  }

  if(!user) return <Login onLogin={onLogin} />;
  return (<div>
    <h2>Welcome {user.username} XP: {user.xp||0}</h2>
    <GameContainer onScore={onScore} />
  </div>);
}
export default App;
