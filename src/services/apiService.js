const BASE_URL = 'http://localhost:3000/api';

function getToken() {
  return localStorage.getItem('token');
}

function setToken(token) {
  if (token) localStorage.setItem('token', token);
  else localStorage.removeItem('token');
}

async function request(method, path, body, opts = {}) {
  const url = `${BASE_URL}${path}`;
  const headers = opts.headers ? { ...opts.headers } : {};
  headers['Content-Type'] = headers['Content-Type'] || 'application/json';

  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 401) {
    // Unauthorized: clear token and navigate to login
    setToken(null);
    try { window.location.hash = '#login'; } catch (e) {}
    const err = new Error('Unauthorized');
    err.status = 401;
    throw err;
  }

  const contentType = res.headers.get('content-type') || '';
  if (res.ok) {
    if (contentType.includes('application/json')) return res.json();
    return res.text();
  }

  // Try to parse error body
  let errBody = null;
  try { errBody = await res.json(); } catch (e) { /* ignore */ }
  const err = new Error(errBody?.message || `HTTP ${res.status}`);
  err.status = res.status;
  err.body = errBody;
  throw err;
}

const api = {
  setToken,
  getToken,
  login: async (email, password) => {
    const data = await request('POST', '/auth/login', { email, password });
    // Support several common shapes: { token }, { data: { token } }, { accessToken }
    const token = data?.token || data?.data?.token || data?.accessToken || data?.access_token;
    if (token) setToken(token);
    return data;
  },
  get: (path) => request('GET', path),
  post: (path, body) => request('POST', path, body),
  put: (path, body) => request('PUT', path, body),
  del: (path) => request('DELETE', path),
};

// Also patch global fetch for calls made directly with fetch(url, opts)
if (typeof window !== 'undefined' && window.fetch) {
  const originalFetch = window.fetch.bind(window);
  window.fetch = async (input, init = {}) => {
    try {
      let url = typeof input === 'string' ? input : input?.url;
      // only modify requests to our API base
      if (url && url.startsWith(BASE_URL)) {
        const token = getToken();
        const headers = new Headers(init.headers || (typeof input !== 'string' ? input.headers : undefined));
        if (token && !headers.has('Authorization')) {
          headers.set('Authorization', `Bearer ${token}`);
        }

        // If body is FormData, don't force Content-Type; otherwise ensure default
        if (!(init.body instanceof FormData) && !(input && input.body instanceof FormData)) {
          if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
        }

        const newInit = { ...init, headers };
        return originalFetch(input, newInit);
      }
    } catch (e) {
      // if anything fails, fallback to original fetch
      return originalFetch(input, init);
    }
    return originalFetch(input, init);
  };
}

export default api;
