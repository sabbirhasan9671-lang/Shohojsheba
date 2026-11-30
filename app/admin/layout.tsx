import { sb } from '@/lib/supabase/server';
export default async function A({ children }: { children: React.ReactNode }) {
  const s = await sb(); const { data } = await s.rpc('is_admin');
  if (!data) return <div className="w"><p className="note">এই অ্যাকাউন্টে Admin অনুমতি নেই।</p></div>;
  return <div className="w"><h1>Admin ড্যাশবোর্ড</h1>{children}</div>;
}
