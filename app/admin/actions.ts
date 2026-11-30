'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { sb } from '@/lib/supabase/server';
export async function saveItem(fd: FormData) {
  const s = await sb(); const id = String(fd.get('id'));
  const j = (k: string) => { const v = String(fd.get(k) ?? '').trim(); if (!v) return null; try { return JSON.parse(v); } catch { throw new Error(`"${k}" ফিল্ডে JSON ভুল আছে`); } };
  const row = { module: fd.get('module'), category_id: fd.get('category_id') || null, slug: fd.get('slug'), status: fd.get('status'),
    title: j('title'), description: j('description'), overview: j('overview'), notice: j('notice'),
    eligibility: j('eligibility') ?? [], documents: j('documents') ?? [], steps: j('steps') ?? [], fees: j('fees'), processing_time: j('processing_time'),
    faqs: j('faqs') ?? [], official_links: j('official_links') ?? [], extra: j('extra') ?? {},
    is_popular: fd.get('is_popular') === 'on', sort_order: Number(fd.get('sort_order')) || 0, last_verified: fd.get('last_verified') || null, source_url: fd.get('source_url') || null };
  const { error } = id === 'new' ? await s.from('items').insert(row) : await s.from('items').update(row).eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/', 'layout'); redirect('/admin');
}
export async function setStatus(fd: FormData) {
  const s = await sb(); const { error } = await s.from('items').update({ status: fd.get('status') }).eq('id', String(fd.get('id')));
  if (error) throw new Error(error.message); revalidatePath('/', 'layout');
}
