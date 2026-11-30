import { sb } from './supabase/server';
export type Bi = { bn: string; en: string };
export const MODULES: Record<string, { db: string; bn: string; en: string; color: string }> = {
  'citizen-services': { db: 'citizen', bn: 'নাগরিক সেবা', en: 'Citizen Services', color: '#2864E8' },
  education: { db: 'education', bn: 'শিক্ষা', en: 'Education', color: '#16A085' },
  scholarship: { db: 'scholarship', bn: 'বৃত্তি', en: 'Scholarship', color: '#5B4BC4' },
};
export const routeOf = (db: string) => Object.keys(MODULES).find((k) => MODULES[k].db === db)!;
export async function getItems(db: string): Promise<any[]> {
  const s = await sb();
  const { data } = await s.from('items').select('slug,title,module,is_popular,categories(name)').eq('module', db).eq('status', 'published').order('sort_order');
  return data ?? [];
}
export async function getItem(db: string, slug: string): Promise<any> {
  const s = await sb();
  const { data } = await s.from('items').select('*,categories(name)').eq('module', db).eq('slug', slug).eq('status', 'published').maybeSingle();
  return data;
}
export async function getSite(key: string): Promise<any> {
  const s = await sb();
  const { data } = await s.from('site_content').select('value').eq('key', key).maybeSingle();
  return data?.value;
}
export async function counts(): Promise<Record<string, number>> {
  const s = await sb();
  const { data } = await s.from('items').select('module').eq('status', 'published');
  const r: Record<string, number> = {};
  (data ?? []).forEach((d: any) => (r[d.module] = (r[d.module] || 0) + 1));
  return r;
}
