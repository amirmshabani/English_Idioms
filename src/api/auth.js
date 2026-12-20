// Placeholder auth API — the site has no backend yet.
//
// TODO: replace each body with a real request, e.g.
//   const res = await fetch('/api/auth/signup', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(payload),
//   });
//   if (!res.ok) throw new Error((await res.json()).message);
//   return res.json();
// Rejections are surfaced to the user as-is, so the API should throw with a
// user-safe `message`.

const simulateLatency = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** TODO: real endpoint — POST /api/auth/signup */
export async function signupUser(payload) {
  await simulateLatency(700);
  return { name: payload.name, email: payload.email };
}

/** TODO: real endpoint — POST /api/auth/login */
export async function loginUser(payload) {
  await simulateLatency(700);
  return { email: payload.email };
}
