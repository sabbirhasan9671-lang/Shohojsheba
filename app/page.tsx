import Link from 'next/link';
import { MODULES, counts, getSite, getItems } from '@/lib/repo';
export const dynamic = 'force-dynamic';
export default async function Home() {
  const [c, hero, pop] = await Promise.all([counts(), getSite('home.hero'), getItems('citizen')]);
  return (<>
    <section className="hero"><div className="w"><h1>{hero?.title?.bn ?? 'আপনার প্রয়োজনীয় সেবা, এখন আরও সহজ।'}</h1><p>{hero?.subtitle?.bn}</p></div></section>
    <div className="w"><h2>তিনটি মডিউল</h2><div className="grid">
      {Object.entries(MODULES).map(([k, m]) => <Link key={k} href={'/' + k} className="card" style={{ ['--ac' as any]: m.color }}><h3>{m.bn}</h3><small>{c[m.db] ?? 0}টি গাইড</small></Link>)}</div>
      <h2>জনপ্রিয় সেবা</h2><div className="grid">{pop.filter((i) => i.is_popular).map((i) => <Link key={i.slug} href={`/citizen-services/${i.slug}`} className="card"><h3>{i.title.bn}</h3><small>{i.title.en}</small></Link>)}</div>
      {!Object.keys(c).length && <p className="note">এখনো কোনো কনটেন্ট প্রকাশিত হয়নি। Admin থেকে প্রকাশ করুন।</p>}</div></>);
}
