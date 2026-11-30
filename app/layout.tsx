import './globals.css';
import Link from 'next/link';
import { MODULES, getSite } from '@/lib/repo';
export const metadata = { title: 'ShohojSheba (সহজসেবা)', description: 'নাগরিক সেবা, শিক্ষা ও বৃত্তির তথ্য ও নির্দেশিকা এক ঠিকানায়।' };
export default async function Root({ children }: { children: React.ReactNode }) {
  const d = await getSite('disclaimer');
  return (
    <html lang="bn"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&family=Inter:wght@400;600&display=swap" /></head>
    <body><header><div className="w"><b><Link href="/">ShohojSheba</Link></b>
      <nav aria-label="Main"><Link href="/">হোম</Link>{Object.entries(MODULES).map(([k, m]) => <Link key={k} href={'/' + k}>{m.bn}</Link>)}<Link href="/admin">Admin</Link></nav></div></header>
      <main>{children}</main>
      <footer><div className="w"><p>{d?.bn ?? 'ShohojSheba একটি স্বাধীন তথ্য প্ল্যাটফর্ম, সরকারি ওয়েবসাইট নয়।'}</p></div></footer></body></html>
  );
}
