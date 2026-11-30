import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MODULES, getItems } from '@/lib/repo';
export const dynamic = 'force-dynamic';
export default async function List({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params; const m = MODULES[module]; if (!m) notFound();
  const items = await getItems(m.db);
  return (<div className="w" style={{ ['--ac' as any]: m.color }}><h1 style={{ color: m.color }}>{m.bn}</h1>
    {items.length ? <div className="grid">{items.map((i) => <Link key={i.slug} href={`/${module}/${i.slug}`} className="card"><h3>{i.title.bn}</h3><small>{i.categories?.name?.bn}</small></Link>)}</div> : <p className="note">এখনো কিছু প্রকাশিত হয়নি।</p>}</div>);
}
