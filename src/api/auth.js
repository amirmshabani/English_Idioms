// Real Supabase auth API replacing the placeholder; fails softly if client is missing.
import { supabase } from '../lib/supabase';

// Shared guard: report a clear error when Supabase env vars are missing.
function requireClient() {
  if (!supabase) throw new Error('Authentication is not configured.');
  return supabase;
}

// Sign up with email/password and store the name in user metadata.
export async function signupUser({ name, email, password }) {
  const { data, error } = await requireClient().auth.signUp({
    email,
    password,
    options: { data: { name } },
  });
  // Throw Supabase's real error message so the form shows it inline.
  if (error) throw new Error(error.message);
  return data;
}

// Log in with email/password; Supabase persists the session ("remember me").
export async function loginUser({ email, password }) {
  const { data, error } = await requireClient().auth.signInWithPassword({ email, password });
  if (error) throw new Error(error.message);
  return data;
}

// End the current Supabase session.
export async function logoutUser() {
  const { error } = await requireClient().auth.signOut();
  if (error) throw new Error(error.message);
}
