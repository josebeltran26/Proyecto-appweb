// Cliente Fetch API centralizado para GameDepot Storefront
const API_BASE_URL = window.GAMEDEPOT_API_URL || 'http://localhost:8081/api';

const TokenStorage = {
  getToken() {
    return localStorage.getItem('gd_token');
  },
  setSession(sesion) {
    if (sesion && sesion.token) {
      localStorage.setItem('gd_token', sesion.token);
    }
    if (sesion && sesion.usuario) {
      localStorage.setItem('gd_usuario', JSON.stringify(sesion.usuario));
    }
  },
  getUser() {
    try {
      const raw = localStorage.getItem('gd_usuario');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  setUser(user) {
    if (user) {
      localStorage.setItem('gd_usuario', JSON.stringify(user));
    }
  },
  clear() {
    localStorage.removeItem('gd_token');
    localStorage.removeItem('gd_usuario');
  },
  isAuthenticated() {
    return Boolean(this.getToken());
  }
};

async function apiFetch(endpoint, options = {}) {
  const token = TokenStorage.getToken();
  const headers = {
    'Accept': 'application/json',
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {})
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (response.status === 401) {
    TokenStorage.clear();
    if (options.redirectOn401 !== false) {
      window.location.href = 'login.html';
    }
    throw new Error('Tu sesión ha expirado. Inicia sesión nuevamente.');
  }

  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    let message = `Error ${response.status}`;
    if (data && typeof data === 'object') {
      if (Array.isArray(data.details) && data.details.length > 0) {
        message = data.details.join(' ');
      } else if (data.message) {
        message = data.message;
      }
    }
    const err = new Error(message);
    err.status = response.status;
    err.data = data;
    throw err;
  }

  return data;
}

const GameDepotAPI = {
  auth: {
    login(email, password) {
      return apiFetch('/auth', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
        redirectOn401: false
      });
    }
  },
  usuario: {
    registrar(payload) {
      return apiFetch('/usuario', {
        method: 'POST',
        body: JSON.stringify(payload),
        redirectOn401: false
      });
    },
    me() {
      return apiFetch('/usuario/me');
    },
    actualizarMe(payload) {
      return apiFetch('/usuario/me', {
        method: 'PATCH',
        body: JSON.stringify(payload)
      });
    }
  },
  videojuegos: {
    listar() {
      return apiFetch('/videojuego', { redirectOn401: false });
    },
    obtener(id) {
      return apiFetch(`/videojuego/${encodeURIComponent(id)}`, { redirectOn401: false });
    }
  },
  carrito: {
    obtener() {
      return apiFetch('/carrito');
    },
    agregar(videojuegoId, cantidad = 1) {
      return apiFetch('/carrito/items', {
        method: 'POST',
        body: JSON.stringify({ videojuegoId, cantidad })
      });
    },
    actualizarCantidad(itemId, cantidad) {
      return apiFetch(`/carrito/items/${encodeURIComponent(itemId)}`, {
        method: 'PATCH',
        body: JSON.stringify({ cantidad })
      });
    },
    eliminar(itemId) {
      return apiFetch(`/carrito/items/${encodeURIComponent(itemId)}`, {
        method: 'DELETE'
      });
    }
  },
  ordenes: {
    crear() {
      return apiFetch('/ordenes', { method: 'POST' });
    },
    listar(pagina = 0, tamano = 10) {
      return apiFetch(`/ordenes?pagina=${pagina}&tamano=${tamano}`);
    },
    pendiente() {
      return apiFetch('/ordenes/pendiente');
    },
    detalle(ordenId) {
      return apiFetch(`/ordenes/${encodeURIComponent(ordenId)}`);
    }
  },
  pagos: {
    crear(ordenId) {
      return apiFetch('/pagos', {
        method: 'POST',
        body: JSON.stringify({ ordenId })
      });
    }
  }
};
