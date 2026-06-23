const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const sessionKey = 'enlace-vital-session';

function authHeaders(accessToken) {
  return {
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${accessToken ?? supabaseAnonKey}`,
    'Content-Type': 'application/json',
  };
}

async function authRequest(path, options = {}) {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Faltan las credenciales de Supabase.');
  }

  const response = await fetch(`${supabaseUrl}/auth/v1/${path}`, {
    ...options,
    headers: {
      ...authHeaders(options.accessToken),
      ...options.headers,
    },
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = payload.msg || payload.message || 'Supabase Auth no pudo procesar la solicitud.';

    if (message.toLowerCase().includes('email rate limit exceeded')) {
      throw new Error(
        'Supabase alcanzó el límite de correos de confirmación. Espera unos minutos o configura SMTP propio en Supabase Auth.',
      );
    }

    throw new Error(message);
  }

  return payload;
}

export function getStoredSession() {
  const stored = localStorage.getItem(sessionKey);
  if (!stored) return null;

  try {
    return JSON.parse(stored);
  } catch {
    localStorage.removeItem(sessionKey);
    return null;
  }
}

export function storeSession(session) {
  localStorage.setItem(sessionKey, JSON.stringify(session));
}

export function clearSession() {
  localStorage.removeItem(sessionKey);
}

export function getUserRole(user) {
  return user?.user_metadata?.role || user?.user_metadata?.account_type || 'minorista';
}

export async function fetchProfile(userId, accessToken) {
  const response = await fetch(`${supabaseUrl}/rest/v1/profiles?id=eq.${userId}&select=*`, {
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) return null;

  const rows = await response.json();
  return rows[0] ?? null;
}

async function enrichSession(session) {
  const profile = await fetchProfile(session.user.id, session.access_token);

  if (!profile) return session;

  return {
    ...session,
    user: {
      ...session.user,
      user_metadata: {
        ...session.user.user_metadata,
        full_name: profile.full_name || session.user.user_metadata?.full_name,
        role: profile.role || session.user.user_metadata?.role,
      },
    },
  };
}

export async function signUp({ email, password, fullName, role }) {
  const payload = await authRequest('signup', {
    method: 'POST',
    body: JSON.stringify({
      email,
      password,
      data: {
        full_name: fullName,
        role,
        account_type: role,
      },
    }),
  });

  if (payload.access_token) {
    const session = await enrichSession({
      access_token: payload.access_token,
      refresh_token: payload.refresh_token,
      user: payload.user,
    });
    storeSession(session);
    return session;
  }

  return {
    pendingConfirmation: true,
    user: payload.user,
  };
}

export async function signIn({ email, password }) {
  const payload = await authRequest('token?grant_type=password', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  const session = await enrichSession({
    access_token: payload.access_token,
    refresh_token: payload.refresh_token,
    user: payload.user,
  });

  storeSession(session);
  return session;
}

export async function getCurrentUser(accessToken) {
  return authRequest('user', {
    method: 'GET',
    accessToken,
  });
}

export async function updateUserMetadata({ accessToken, fullName, role }) {
  const payload = await authRequest('user', {
    method: 'PUT',
    accessToken,
    body: JSON.stringify({
      data: {
        full_name: fullName,
        role,
        account_type: role,
      },
    }),
  });

  await fetch(`${supabaseUrl}/rest/v1/profiles?id=eq.${payload.id}`, {
    method: 'PATCH',
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      full_name: fullName,
      role,
    }),
  }).catch(() => null);

  const currentSession = getStoredSession();
  const session = {
    ...currentSession,
    user: payload,
  };

  storeSession(session);
  return session;
}
