import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MODULES, getItem } from '@/lib/repo';
import Checklist from '@/components/Checklist';
export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }: { params: Promise<{ module: string; slug: string }> }) {
  const { module, slug } = await params; const m = MODULES[module]; const i = m && (await getItem(m.db, slug));
  return { title: i ? `${i.title.bn} — ShohojSheba` : 'ShohojSheba' };
}
export default async function Detail({ params }: { params: Promise<{ module: string; slug: string }> }) {
  const { module, slug } = await params; const m = MODULES[module]; if (!m) notFound();
  const i = await getItem(m.db, slug); if (!i) notFound();
  const pending = 'যাচাই চলছে — অফিসিয়াল ওয়েবসাইট দেখুন।';
  const E = (a: any[]) => a ?? [];
  return (<div className="w" style={{ ['--ac' as any]: m.color }}>
    <p className="mu"><Link href="/">হোম</Link> / <Link href={'/' + module}>{m.bn}</Link> / {i.title.bn}</p>
    <h1>{i.title.bn}</h1><small className="mu">{i.categories?.name?.bn}</small>
    {i.notice && <div className="note">{i.notice.bn}</div>}
    {i.overview && <div className="box"><h2>পরিচিতি</h2><p>{i.overview.bn}</p></div>}
    {E(i.eligibility).length > 0 && <div className="box"><h2>যোগ্যতা</h2><ul>{E(i.eligibility).map((e: any, k: number) => <li key={k}>{e.bn}</li>)}</ul></div>}
    {E(i.documents).length > 0 && <div className="box"><h2>প্রয়োজনীয় কাগজপত্র</h2><Checklist id={i.id} items={E(i.documents).map((d: any) => d.label.bn)} /></div>}
    {E(i.steps).length > 0 && <div className="box"><h2>আবেদনের ধাপ</h2><ol>{E(i.steps).map((s: any, k: number) => <li key={k}><b>{s.title?.bn}</b> {s.body?.bn}</li>)}</ol></div>}
    <div className="box"><h2>ফি ও সময়</h2><p>ফি: {i.fees?.bn ?? pending}<br />সময়: {i.processing_time?.bn ?? pending}</p></div>
    {E(i.extra && Object.keys(i.extra).length ? [1] : []).length > 0 && <div className="box"><h2>বিস্তারিত</h2><pre style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(i.extra, null, 2)}</pre></div>}
    {E(i.official_links).map((l: any, k: number) => l.url && <a key={k} className="btn" href={l.url} target="_blank" rel="noopener noreferrer">{l.label?.bn ?? 'অফিসিয়াল ওয়েবসাইটে যান'}</a>)}
    {E(i.faqs).length > 0 && <div className="box"><h2>সাধারণ প্রশ্ন</h2>{E(i.faqs).map((f: any, k: number) => <details key={k}><summary><b>{f.q?.bn}</b></summary><p>{f.a?.bn}</p></details>)}</div>}
    <div className="box"><h2>তথ্যসূত্র ও যাচাই</h2><p>সর্বশেষ যাচাই: {i.last_verified ?? 'এখনো যাচাই হয়নি'}<br />উৎস: {i.source_url ?? 'যাচাই চলছে'}</p></div></div>);
}
