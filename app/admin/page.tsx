import Link from 'next/link';
import { sb } from '@/lib/supabase/server';
import { setStatus } from './actions';
export const dynamic = 'force-dynamic';
export default async function Admin() {
  const s = await sb(); const { data } = await s.from('items').select('id,slug,module,status,title').order('module').order('sort_order');
  return (<><p><Link className="btn" href="/admin/new">+ নতুন এন্ট্রি</Link></p><div className="box" style={{ overflowX: 'auto' }}><table><thead><tr><th>শিরোনাম</th><th>মডিউল</th><th>স্ট্যাটাস</th><th></th></tr></thead><tbody>
    {(data ?? []).map((i: any) => <tr key={i.id}><td>{i.title.bn}</td><td>{i.module}</td><td><form action={setStatus} style={{ display: 'flex', gap: 6 }}><input type="hidden" name="id" value={i.id} /><select name="status" defaultValue={i.status}><option>draft</option><option>published</option><option>archived</option></select><button className="btn">সেভ</button></form></td><td><Link href={`/admin/${i.id}`}>এডিট</Link></td></tr>)}</tbody></table></div></>);
}
