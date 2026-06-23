const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const sessionKey = 'enlace-vital-session';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

function getAccessToken() {
  const stored = localStorage.getItem(sessionKey);
  if (!stored) return null;

  try {
    return JSON.parse(stored)?.access_token ?? null;
  } catch {
    return null;
  }
}

export async function supabaseRequest(path, options = {}) {
  if (!isSupabaseConfigured) {
    throw new Error('Faltan VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.');
  }

  const accessToken = getAccessToken();

  const response = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${accessToken ?? supabaseAnonKey}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'Supabase no pudo procesar la solicitud.');
  }

  if (response.status === 204) return null;
  return response.json();
}
