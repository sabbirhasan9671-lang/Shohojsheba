'use client';
import { useEffect, useState } from 'react';
export default function Checklist({ id, items }: { id: string; items: string[] }) {
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem('ck:' + id) || '[]')); } catch {} }, [id]);
  const save = (d: number[]) => { setDone(d); try { localStorage.setItem('ck:' + id, JSON.stringify(d)); } catch {} };
  const pct = items.length ? Math.round((done.length / items.length) * 100) : 0;
  return (<div><p className="mu">{done.length}/{items.length} সম্পন্ন ({pct}%)</p>
    {items.map((t, k) => <label key={k} className="ck"><input style={{ width: 20 }} type="checkbox" checked={done.includes(k)} onChange={() => save(done.includes(k) ? done.filter((x) => x !== k) : [...done, k])} />{t}</label>)}
    <p><button className="btn" onClick={() => save([])}>রিসেট</button> <button className="btn" onClick={() => navigator.clipboard.writeText(items.map((t, k) => (done.includes(k) ? '[x] ' : '[ ] ') + t).join('\n'))}>কপি</button> <button className="btn" onClick={() => window.print()}>প্রিন্ট</button></p></div>);
}
