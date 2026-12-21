// Guard Supabase client creation so a bad/missing .env never crashes the app.
import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Normalize the URL to its origin; a trailing path like /rest/v1/ makes createClient throw.
function normalizeUrl(value) {
  if (!value) return '';
  try {
    return new URL(value).origin;
  } catch {
    return '';
  }
}

const url = normalizeUrl(rawUrl);

// Shared client; null when env vars are missing or invalid.
export const supabase =
  url && anonKey
    ? createClient(url, anonKey)
    : (console.error(
        'Supabase is not configured: set VITE_SUPABASE_URL (site origin) and VITE_SUPABASE_ANON_KEY in .env.'
      ),
      null);
