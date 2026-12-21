// Supabase client configured from .env values; keys are never hardcoded.
import { createClient } from '@supabase/supabase-js';

// Shared client used by the auth API and auth context.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
