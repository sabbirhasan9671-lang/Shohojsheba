import { sb } from '@/lib/supabase/server';
import { saveItem } from '../actions';
export const dynamic = 'force-dynamic';
const J = ['title', 'description', 'overview', 'notice', 'eligibility', 'documents', 'steps', 'fees', 'processing_time', 'faqs', 'official_links', 'extra'];
export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const s = await sb();
  const { data: cats } = await s.from('categories').select('id,module,name').order('module').order('sort_order');
  const { data: it } = id === 'new' ? { data: {} as any } : await s.from('items').select('*').eq('id', id).single();
  const x: any = it ?? {};
  return (<form action={saveItem} className="box"><input type="hidden" name="id" value={id} />
    <label>slug (URL)</label><input name="slug" defaultValue={x.slug} required />
    <label>মডিউল</label><select name="module" defaultValue={x.module ?? 'citizen'}><option>citizen</option><option>education</option><option>scholarship</option></select>
    <label>ক্যাটাগরি</label><select name="category_id" defaultValue={x.category_id ?? ''}><option value="">—</option>{(cats ?? []).map((c: any) => <option key={c.id} value={c.id}>{c.module}: {c.name.bn}</option>)}</select>
    <label>স্ট্যাটাস</label><select name="status" defaultValue={x.status ?? 'draft'}><option>draft</option><option>published</option><option>archived</option></select>
    <label><input style={{ width: 'auto' }} type="checkbox" name="is_popular" defaultChecked={x.is_popular} /> জনপ্রিয়</label>
    <label>ক্রম</label><input name="sort_order" type="number" defaultValue={x.sort_order ?? 0} />
    <label>সর্বশেষ যাচাই (YYYY-MM-DD)</label><input name="last_verified" type="date" defaultValue={x.last_verified ?? ''} />
    <label>উৎস লিংক</label><input name="source_url" defaultValue={x.source_url ?? ''} />
    {J.map((k) => <div key={k}><label>{k} (JSON, ফাঁকা = null)</label><textarea name={k} rows={k === 'title' || k === 'fees' ? 3 : 6} defaultValue={x[k] != null ? JSON.stringify(x[k], null, 2) : ''} /></div>)}
    <p><button className="btn">সংরক্ষণ</button></p></form>);
}
