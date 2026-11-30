'use client';
import { useState } from 'react';
import { sbBrowser } from '@/lib/supabase/client';
export default function Login() {
  const [e, setE] = useState(''); const [p, setP] = useState(''); const [err, setErr] = useState('');
  async function go(ev: React.FormEvent) { ev.preventDefault(); const { error } = await sbBrowser().auth.signInWithPassword({ email: e, password: p }); if (error) setErr(error.message); else location.href = '/admin'; }
  return (<div className="w" style={{ maxWidth: 420 }}><h1>Admin লগইন</h1><form onSubmit={go}><label>ইমেইল</label><input type="email" value={e} onChange={(x) => setE(x.target.value)} required /><label>পাসওয়ার্ড</label><input type="password" value={p} onChange={(x) => setP(x.target.value)} required /><p><button className="btn">লগইন</button></p>{err && <p role="alert">{err}</p>}</form></div>);
}
