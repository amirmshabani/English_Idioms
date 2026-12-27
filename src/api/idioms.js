// Idiom submissions API on Supabase; RLS enforces ownership and moderation rules.
import { supabase } from '../lib/supabase';

function requireClient() {
  if (!supabase) throw new Error('سرویس ثبت لغات پیکربندی نشده است.');
  return supabase;
}

// Map a DB row to the shape IdiomCard expects.
function rowToIdiom(row) {
  return {
    id: row.id,
    en: row.idiom,
    fa: row.persian_meaning,
    meaning: row.persian_meaning,
    examples: [row.example],
    accent: 'amber',
    categoryId: row.category,
    approved: true,
  };
}

// Public site: approved idioms only (enforced by RLS).
export async function fetchApprovedIdioms() {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('idioms')
    .select('id, idiom, persian_meaning, example, category')
    .eq('status', 'approved')
    .order('created_at', { ascending: false });
  if (error) return [];
  return (data || []).map(rowToIdiom);
}

// Dashboard: the logged-in user's own submissions with their status.
export async function fetchMyIdioms() {
  const client = requireClient();
  const { data: userData, error: userError } = await client.auth.getUser();
  if (userError || !userData?.user) throw new Error('ابتدا وارد حساب خود شوید.');
  const { data, error } = await client
    .from('idioms')
    .select('id, idiom, persian_meaning, example, category, status, created_at')
    .eq('owner_id', userData.user.id)
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data || [];
}

// Create a submission; status is always 'pending' (also enforced by RLS).
export async function createIdiom({ idiom, persian_meaning, example, category }) {
  const client = requireClient();
  const { data, error } = await client
    .from('idioms')
    .insert({ idiom, persian_meaning, example, category, status: 'pending' })
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

// Edit an own, non-approved row. The DB trigger re-queues rejected idioms.
export async function updateIdiom(id, { idiom, persian_meaning, example, category }) {
  const client = requireClient();
  const { data, error } = await client
    .from('idioms')
    .update({ idiom, persian_meaning, example, category })
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

// Delete an own, non-approved row.
export async function deleteIdiom(id) {
  const client = requireClient();
  const { error } = await client.from('idioms').delete().eq('id', id);
  if (error) throw new Error(error.message);
}
