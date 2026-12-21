// Real Supabase auth API replacing the placeholder.
import { supabase } from '../lib/supabase';

// Sign up with email/password and store the name in user metadata.
export async function signupUser({ name, email, password }) {
  const { data, error } = await supabase.auth.signUp({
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
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error(error.message);
  return data;
}

// End the current Supabase session.
export async function logoutUser() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}
