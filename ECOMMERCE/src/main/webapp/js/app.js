const CLOUDINARY_CLOUD_NAME = 'myg7cgyc';

function resolveCloudinaryUrl(urlOrId, width = 640) {
  if (!urlOrId) return '';
  const trimmed = String(urlOrId).trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto,w_${width}/${trimmed.replace(/^\/+/, '')}`;
}

function renderMediaBox(urlOrId, altText, fallbackText, width = 640) {
  const src = resolveCloudinaryUrl(urlOrId, width);
  if (!src) {
    return `<div class="placeholder-text">${escapeHtml(fallbackText)}</div>`;
  }
  return `<img referrerpolicy="no-referrer" src="${escapeHtml(src)}" alt="${escapeHtml(altText)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><div class="placeholder-text" style="display:none">${escapeHtml(fallbackText)}</div>`;
}
// Lógica compartida y controladores de pantalla para GameDepot Storefront

const SVG_ICONS = {
  logo: `<svg class="logo-mark" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="36" height="36" rx="9" fill="#1d4ed8"/>
    <path d="M11 14.5C11 12.567 12.567 11 14.5 11H21.5C23.433 11 25 12.567 25 14.5V21.5C25 23.433 23.433 25 21.5 25H14.5C12.567 25 11 23.433 11 21.5V14.5Z" stroke="#ffffff" stroke-width="2"/>
    <path d="M15 18H18M16.5 16.5V19.5" stroke="#60a5fa" stroke-width="2" stroke-linecap="round"/>
    <circle cx="21.5" cy="17" r="1.2" fill="#10b981"/>
    <circle cx="20" cy="19.5" r="1.2" fill="#f59e0b"/>
  </svg>`,
  search: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  cart: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
  key: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>`,
  shield: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  bolt: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
};

function formatCurrency(amount) {
  const num = Number(amount || 0);
  return `$${num.toFixed(2)} MXN`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3500);
}

function getInitials(nombre) {
  if (!nombre) return 'GD';
  const parts = nombre.trim().split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || 'GD';
}

function renderSharedIcons() {
  document.querySelectorAll('.logo').forEach(logoEl => {
    if (!logoEl.querySelector('.logo-mark')) {
      const nameEl = logoEl.querySelector('.logo-name');
      const subEl = logoEl.querySelector('.logo-sub');
      const nameText = nameEl ? nameEl.textContent : 'GameDepot';
      const subText = subEl ? subEl.textContent : 'KEY DISTRIBUTION NODE';
      logoEl.innerHTML = `${SVG_ICONS.logo}<div class="logo-text"><span class="logo-name">${escapeHtml(nameText)}</span><span class="logo-sub">${escapeHtml(subText)}</span></div>`;
    }
  });

  document.querySelectorAll('.search-icon').forEach(el => {
    el.innerHTML = SVG_ICONS.search;
  });

  document.querySelectorAll('.cart-icon').forEach(el => {
    const badge = el.querySelector('.cart-badge');
    const count = badge ? badge.textContent : '0';
    el.innerHTML = `${SVG_ICONS.cart}<span class="cart-badge">${escapeHtml(count)}</span>`;
  });
}

async function hydrateHeader() {
  renderSharedIcons();

  const searchInput = document.querySelector('.search-bar input');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const q = searchInput.value.trim();
        window.location.href = q ? `catalogo.html?q=${encodeURIComponent(q)}` : 'catalogo.html';
      }
    });
  }

  const userProfile = document.querySelector('.user-profile');
  const cartBadge = document.querySelector('.cart-badge');
  const user = TokenStorage.getUser();

  if (userProfile) {
    if (TokenStorage.isAuthenticated() && user) {
      userProfile.href = 'perfil.html';
      const avatar = userProfile.querySelector('.user-avatar');
      const nameEl = userProfile.querySelector('.user-name');
      const emailEl = userProfile.querySelector('.user-email');
      if (avatar) avatar.textContent = getInitials(user.nombre);
      if (nameEl) nameEl.textContent = user.nombre || 'Mi Cuenta';
      if (emailEl) emailEl.textContent = user.email || '';
    } else {
      userProfile.href = 'login.html';
      const avatar = userProfile.querySelector('.user-avatar');
      const nameEl = userProfile.querySelector('.user-name');
      const emailEl = userProfile.querySelector('.user-email');
      if (avatar) avatar.textContent = 'IN';
      if (nameEl) nameEl.textContent = 'Iniciar sesión';
      if (emailEl) emailEl.textContent = 'Accede a tu cuenta';
    }
  }

  if (cartBadge) {
    if (TokenStorage.isAuthenticated()) {
      try {
        const carrito = await GameDepotAPI.carrito.obtener();
        cartBadge.textContent = carrito?.cantidadProductos ?? carrito?.cantidadItems ?? 0;
      } catch {
        cartBadge.textContent = '0';
      }
    } else {
      cartBadge.textContent = '0';
    }
  }
}

function buildGameCardHTML(game) {
  const categoria = game.categoria?.nombre || 'Digital Key';
  const stock = Number(game.stock ?? 0);
  const price = formatCurrency(game.precio);
  return `
    <article class="game-card">
      <div class="game-card-img">
        <span class="badge badge-verified">DIGITAL KEY</span>
        ${renderMediaBox(game.imagenes?.[0], game.nombre, game.nombre, 600)}
      </div>
      <div class="game-card-body">
        <div class="game-card-tags">
          <span class="tag">${escapeHtml(categoria)}</span>
          <span class="tag">${stock > 0 ? 'ENTREGA INMEDIATA' : 'AGOTADO'}</span>
        </div>
        <h3 class="game-card-title">
          <a href="detalle-producto.html?id=${game.id}" style="color:inherit">${escapeHtml(game.nombre)}</a>
        </h3>
        <p class="game-card-platform">${escapeHtml(game.descripcion ? game.descripcion.slice(0, 72) + (game.descripcion.length > 72 ? '...' : '') : 'Clave digital oficial')}</p>
        <p class="game-card-stock">Stock disponible: ${stock} uds</p>
        <div class="game-card-pricing">
          <span class="price-current">${price}</span>
        </div>
        <div class="d-flex gap-1">
          <a href="detalle-producto.html?id=${game.id}" class="btn btn-secondary" style="flex:1">Ver detalle</a>
          <button type="button" class="btn btn-primary btn-add-cart" data-id="${game.id}" ${stock <= 0 ? 'disabled' : ''}>+ Carrito</button>
        </div>
      </div>
    </article>
  `;
}

function bindQuickAddButtons(container) {
  container.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!TokenStorage.isAuthenticated()) {
        showToast('Inicia sesión para agregar videojuegos al carrito.', 'error');
        setTimeout(() => { window.location.href = 'login.html'; }, 800);
        return;
      }
      const id = Number(btn.dataset.id);
      btn.disabled = true;
      try {
        const carrito = await GameDepotAPI.carrito.agregar(id, 1);
        const badge = document.querySelector('.cart-badge');
        if (badge) badge.textContent = carrito?.cantidadProductos ?? carrito?.cantidadItems ?? 1;
        showToast('Videojuego agregado al carrito.', 'success');
      } catch (err) {
        showToast(err.message || 'No se pudo agregar al carrito.', 'error');
      } finally {
        btn.disabled = false;
      }
    });
  });
}

// 1. HOME (index.html)
async function initHome() {
  const featuredGrid = document.getElementById('home-featured-grid');
  const offersGrid = document.getElementById('home-offers-grid');
  const categoriesContainer = document.getElementById('home-categories');
  if (!featuredGrid) return;

  try {
    const games = await GameDepotAPI.videojuegos.listar();
    if (!Array.isArray(games) || games.length === 0) {
      featuredGrid.innerHTML = '<div class="empty-state">No hay videojuegos activos disponibles en este momento.</div>';
      return;
    }

    const featured = games.slice(0, 4);
    const offers = games.slice(0, 4).reverse();

    featuredGrid.innerHTML = featured.map(buildGameCardHTML).join('');
    bindQuickAddButtons(featuredGrid);

    if (offersGrid) {
      offersGrid.innerHTML = offers.map(buildGameCardHTML).join('');
      bindQuickAddButtons(offersGrid);
    }

    if (categoriesContainer) {
      const uniqueCats = [...new Set(games.map(g => g.categoria?.nombre).filter(Boolean))];
      categoriesContainer.innerHTML = uniqueCats.map(cat =>
        `<a href="catalogo.html?categoria=${encodeURIComponent(cat)}" class="category-pill">${escapeHtml(cat)}</a>`
      ).join('');
    }
  } catch (err) {
    featuredGrid.innerHTML = `<div class="alert-box error">No se pudo conectar con la API (${escapeHtml(err.message)}). Verifica que GameDepotAPI esté ejecutándose en http://localhost:8081.</div>`;
  }
}

// 2. CATALOGO (catalogo.html)
async function initCatalogo() {
  const grid = document.querySelector('.game-grid');
  const resultsCount = document.querySelector('.results-count');
  if (!grid || document.getElementById('home-featured-grid')) return;

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q') || '';
  const initialCat = params.get('categoria') || '';
  const searchInput = document.querySelector('.search-bar input');
  if (searchInput && initialQuery) searchInput.value = initialQuery;

  let allGames = [];

  function renderFiltered() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    const maxPriceInput = document.querySelector('.filter-sidebar input[type="range"]');
    const maxPrice = maxPriceInput ? Number(maxPriceInput.value) : Infinity;

    const checkedCats = Array.from(document.querySelectorAll('.filter-cat-checkbox:checked')).map(c => c.value.toLowerCase());

    const filtered = allGames.filter(g => {
      const matchQuery = !q || g.nombre.toLowerCase().includes(q) || (g.descripcion || '').toLowerCase().includes(q) || (g.categoria?.nombre || '').toLowerCase().includes(q);
      const matchCat = checkedCats.length === 0 || checkedCats.includes((g.categoria?.nombre || '').toLowerCase());
      const matchPrice = Number(g.precio || 0) <= maxPrice;
      return matchQuery && matchCat && matchPrice;
    });

    if (resultsCount) {
      resultsCount.textContent = `${filtered.length} resultado${filtered.length === 1 ? '' : 's'}`;
    }

    const chipsBar = document.getElementById('active-filters-chips') || document.querySelector('.chips-bar');
    if (chipsBar) {
      const chips = [];
      if (q) {
        chips.push(`<span class="chip">Búsqueda: "${escapeHtml(q)}" <button type="button" class="chip-remove" data-clear="q" aria-label="Quitar búsqueda" style="background:none;border:none;color:inherit">×</button></span>`);
      }
      checkedCats.forEach(cat => {
        chips.push(`<span class="chip">${escapeHtml(cat)} <button type="button" class="chip-remove" data-clear="cat" data-val="${escapeHtml(cat)}" aria-label="Quitar categoría" style="background:none;border:none;color:inherit">×</button></span>`);
      });
      if (maxPriceInput && Number(maxPriceInput.value) < Number(maxPriceInput.max)) {
        chips.push(`<span class="chip">Precio máx: $${maxPriceInput.value} MXN <button type="button" class="chip-remove" data-clear="price" aria-label="Quitar precio" style="background:none;border:none;color:inherit">×</button></span>`);
      }
      if (chips.length > 0) {
        chips.push(`<button type="button" class="btn btn-ghost btn-sm" id="btn-clear-all-filters">Limpiar filtros</button>`);
      }
      chipsBar.innerHTML = chips.join('');

      chipsBar.querySelectorAll('.chip-remove').forEach(btn => {
        btn.addEventListener('click', () => {
          const type = btn.dataset.clear;
          if (type === 'q' && searchInput) searchInput.value = '';
          if (type === 'cat') {
            document.querySelectorAll('.filter-cat-checkbox').forEach(cb => {
              if (cb.value.toLowerCase() === (btn.dataset.val || '').toLowerCase()) cb.checked = false;
            });
          }
          if (type === 'price' && maxPriceInput) {
            maxPriceInput.value = maxPriceInput.max;
            const rangeLabel = document.querySelector('.range-value');
            if (rangeLabel) rangeLabel.textContent = `Precio máximo: $${maxPriceInput.max} MXN`;
          }
          renderFiltered();
        });
      });

      document.getElementById('btn-clear-all-filters')?.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        document.querySelectorAll('.filter-cat-checkbox').forEach(cb => { cb.checked = false; });
        if (maxPriceInput) {
          maxPriceInput.value = maxPriceInput.max;
          const rangeLabel = document.querySelector('.range-value');
          if (rangeLabel) rangeLabel.textContent = `Precio máximo: $${maxPriceInput.max} MXN`;
        }
        renderFiltered();
      });
    }

    if (filtered.length === 0) {
      grid.innerHTML = '<div class="empty-state">No se encontraron videojuegos con los filtros seleccionados.</div>';
      return;
    }

    grid.innerHTML = filtered.map(buildGameCardHTML).join('');
    bindQuickAddButtons(grid);
  }

  try {
    allGames = await GameDepotAPI.videojuegos.listar();
    const maxPriceVal = Math.max(120, ...allGames.map(g => Math.ceil(Number(g.precio || 0))));
    const rangeInput = document.querySelector('.filter-sidebar input[type="range"]');
    const rangeLabel = document.querySelector('.range-value');
    if (rangeInput) {
      rangeInput.max = maxPriceVal;
      rangeInput.value = maxPriceVal;
      if (rangeLabel) rangeLabel.textContent = `Precio máximo: $${maxPriceVal} MXN`;
      rangeInput.addEventListener('input', () => {
        if (rangeLabel) rangeLabel.textContent = `Precio máximo: $${rangeInput.value} MXN`;
        renderFiltered();
      });
    }

    // Poblar filtro dinámico de categorías reales de la API
    const firstFilterCard = document.querySelector('.filter-sidebar .filter-card');
    if (firstFilterCard) {
      const uniqueCats = [...new Set(allGames.map(g => g.categoria?.nombre).filter(Boolean))];
      if (uniqueCats.length > 0) {
        firstFilterCard.innerHTML = `<h3 class="filter-title">Categoría</h3>` + uniqueCats.map(cat => {
          const checked = initialCat && initialCat.toLowerCase() === cat.toLowerCase() ? 'checked' : '';
          return `<label class="filter-option"><input type="checkbox" class="filter-cat-checkbox" value="${escapeHtml(cat)}" ${checked}> ${escapeHtml(cat)}</label>`;
        }).join('');
        firstFilterCard.querySelectorAll('.filter-cat-checkbox').forEach(cb => cb.addEventListener('change', renderFiltered));
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', renderFiltered);
    }

    renderFiltered();
  } catch (err) {
    grid.innerHTML = `<div class="alert-box error">Error al cargar catálogo: ${escapeHtml(err.message)}</div>`;
  }
}

// 3. DETALLE PRODUCTO (detalle-producto.html)
async function initDetalle() {
  const titleEl = document.querySelector('.product-title');
  if (!titleEl) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) {
    return;
  }

  try {
    const game = await GameDepotAPI.videojuegos.obtener(id);
    document.title = `GameDepot — ${game.nombre}`;
    titleEl.textContent = game.nombre;

    const skuEl = document.querySelector('.product-sku');
    if (skuEl) skuEl.textContent = `ID #${game.id} · ${game.categoria?.nombre || 'Digital'}`;

    const mainImgBox = document.querySelector('.product-main-img');
    if (mainImgBox) {
      mainImgBox.innerHTML = renderMediaBox(game.imagenes?.[0], game.nombre, game.nombre, 1000);
    }
    const thumbsBox = document.querySelector('.product-thumbs');
    if (thumbsBox && Array.isArray(game.imagenes) && game.imagenes.length > 0) {
      thumbsBox.innerHTML = game.imagenes.map((imgUrl, idx) => `
        <button type="button" class="product-thumb ${idx === 0 ? 'active' : ''}" data-src="${escapeHtml(resolveCloudinaryUrl(imgUrl, 1000))}">
          <img src="${escapeHtml(resolveCloudinaryUrl(imgUrl, 200))}" alt="${escapeHtml(game.nombre)}">
        </button>
      `).join('');
      thumbsBox.querySelectorAll('.product-thumb').forEach(btn => {
        btn.addEventListener('click', () => {
          thumbsBox.querySelectorAll('.product-thumb').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          if (mainImgBox) mainImgBox.innerHTML = `<img src="${escapeHtml(btn.dataset.src)}" alt="${escapeHtml(game.nombre)}">`;
        });
      });
    }

    const priceEl = document.querySelector('.buy-box-price');
    if (priceEl) priceEl.textContent = formatCurrency(game.precio);

    const descValues = document.querySelectorAll('.detail-value');
    if (descValues[0]) descValues[0].textContent = game.categoria?.nombre || 'General';

    const descBlock = document.querySelector('.detail-block p');
    if (descBlock && game.descripcion) descBlock.textContent = game.descripcion;

    const stockAlert = document.querySelector('.buy-box-alert');
    if (stockAlert) {
      stockAlert.textContent = game.stock > 0
        ? `Stock disponible: ${game.stock} claves listas para entrega`
        : 'Sin stock disponible por el momento';
    }

    let qty = 1;
    const qtyVal = document.querySelector('.qty-value');
    const qtyBtns = document.querySelectorAll('.qty-btn');
    if (qtyBtns.length === 2 && qtyVal) {
      qtyVal.textContent = qty;
      qtyBtns[0].addEventListener('click', () => {
        if (qty > 1) {
          qty -= 1;
          qtyVal.textContent = qty;
        }
      });
      qtyBtns[1].addEventListener('click', () => {
        if (qty < Math.min(99, game.stock || 99)) {
          qty += 1;
          qtyVal.textContent = qty;
        }
      });
    }

    const buyBtns = document.querySelectorAll('.buy-box-buttons .btn');
    if (buyBtns[0]) {
      buyBtns[0].addEventListener('click', async (e) => {
        e.preventDefault();
        if (!TokenStorage.isAuthenticated()) {
          window.location.href = 'login.html';
          return;
        }
        try {
          await GameDepotAPI.carrito.agregar(game.id, qty);
          window.location.href = 'carrito.html';
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    }
    if (buyBtns[1]) {
      buyBtns[1].addEventListener('click', async (e) => {
        e.preventDefault();
        if (!TokenStorage.isAuthenticated()) {
          window.location.href = 'login.html';
          return;
        }
        try {
          const carrito = await GameDepotAPI.carrito.agregar(game.id, qty);
          const badge = document.querySelector('.cart-badge');
          if (badge) badge.textContent = carrito?.cantidadProductos ?? carrito?.cantidadItems ?? qty;
          showToast('Agregado al carrito.', 'success');
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    }
  } catch (err) {
    showToast(`No se pudo cargar el videojuego: ${err.message}`, 'error');
  }
}

// 4. LOGIN (login.html)
function initLogin() {
  const form = document.querySelector('form');
  if (!form || !window.location.pathname.endsWith('login.html')) return;

  const emailInput = form.querySelector('input[type="email"]');
  const passInput = form.querySelector('input[type="password"]');
  if (emailInput) emailInput.value = '';
  if (passInput) passInput.value = '';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    try {
      const sesion = await GameDepotAPI.auth.login(emailInput.value.trim(), passInput.value);
      TokenStorage.setSession(sesion);
      showToast('Sesión iniciada correctamente.', 'success');
      window.location.href = 'index.html';
    } catch (err) {
      showToast(err.message || 'Credenciales inválidas.', 'error');
      submitBtn.disabled = false;
    }
  });
}

// 5. REGISTRO (registro.html)
function initRegistro() {
  const form = document.querySelector('form');
  if (!form || !window.location.pathname.endsWith('registro.html')) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const inputs = form.querySelectorAll('input, select');
    const nombre = form.querySelector('#reg-nombre')?.value.trim() || inputs[0]?.value.trim();
    const email = form.querySelector('#reg-email')?.value.trim() || form.querySelector('input[type="email"]')?.value.trim();
    const pais = form.querySelector('#reg-pais')?.value.trim() || 'Mexico';
    const passwords = form.querySelectorAll('input[type="password"]');
    const password = passwords[0]?.value || '';
    const confirm = passwords[1]?.value ?? password;

    if (password !== confirm) {
      showToast('Las contraseñas no coinciden.', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    try {
      await GameDepotAPI.usuario.registrar({ nombre, email, password, pais });
      showToast('Cuenta creada correctamente. Ya puedes iniciar sesión.', 'success');
      setTimeout(() => { window.location.href = 'login.html'; }, 1000);
    } catch (err) {
      showToast(err.message || 'Error al registrar usuario.', 'error');
      submitBtn.disabled = false;
    }
  });
}

// 6. CARRITO (carrito.html)
async function initCarrito() {
  const itemsContainer = document.querySelector('.cart-items');
  if (!itemsContainer) return;

  if (!TokenStorage.isAuthenticated()) {
    itemsContainer.innerHTML = '<div class="empty-state">Inicia sesión para ver tu carrito de compras. <br><br><a href="login.html" class="btn btn-primary">Ir a Iniciar Sesión</a></div>';
    return;
  }

  async function loadCart() {
    try {
      const carrito = await GameDepotAPI.carrito.obtener();
      const items = carrito.items || [];
      const badge = document.querySelector('.cart-badge');
      if (badge) badge.textContent = carrito.cantidadProductos ?? items.length;

      if (items.length === 0) {
        itemsContainer.innerHTML = `<h1 class="cart-title">Tu carrito está vacío</h1><div class="empty-state">Aún no has agregado videojuegos.<br><br><a href="catalogo.html" class="btn btn-primary">Explorar catálogo</a></div>`;
        const summaryCard = document.querySelector('.cart-summary-card');
        if (summaryCard) {
          summaryCard.querySelectorAll('.summary-row span:last-child').forEach(el => { el.textContent = '$0.00 MXN'; });
          const totalEl = summaryCard.querySelector('.summary-total span:last-child');
          if (totalEl) totalEl.textContent = '$0.00 MXN';
          const payBtn = summaryCard.querySelector('.btn-primary');
          if (payBtn) payBtn.style.display = 'none';
        }
        return;
      }

      const itemsHTML = items.map(item => `
        <article class="cart-item" data-item-id="${item.id}">
          <div class="cart-item-img">
            ${renderMediaBox(item.imagenUrl, item.nombreVideojuego, item.nombreVideojuego, 300)}
          </div>
          <div class="cart-item-info">
            <h3 class="cart-item-title">${escapeHtml(item.nombreVideojuego)}</h3>
            <p class="cart-item-meta">${escapeHtml(item.categoria || 'Digital Key')} · Stock: ${item.stockDisponible}</p>
            <div class="cart-item-pricing">
              <span class="price-current">${formatCurrency(item.precioUnitario)}</span>
            </div>
          </div>
          <div class="cart-item-actions">
            <div class="quantity-selector">
              <button type="button" class="qty-btn btn-qty-dec" data-id="${item.id}" data-qty="${item.cantidad}">-</button>
              <span class="qty-value">${item.cantidad}</span>
              <button type="button" class="qty-btn btn-qty-inc" data-id="${item.id}" data-qty="${item.cantidad}">+</button>
            </div>
            <button type="button" class="btn btn-ghost btn-sm text-danger btn-remove-item" data-id="${item.id}">Eliminar</button>
          </div>
        </article>
      `).join('');

      itemsContainer.innerHTML = `<h1 class="cart-title">Tu carrito (${carrito.cantidadProductos || items.length} artículos)</h1>${itemsHTML}`;

      const summaryCard = document.querySelector('.cart-summary-card');
      if (summaryCard) {
        const rows = summaryCard.querySelectorAll('.summary-row span:last-child');
        if (rows[0]) rows[0].textContent = formatCurrency(carrito.subtotal);
        if (rows[1]) rows[1].textContent = `-${formatCurrency(carrito.descuento)}`;
        const totalEl = summaryCard.querySelector('.summary-total span:last-child');
        if (totalEl) totalEl.textContent = formatCurrency(carrito.total);
      }

      itemsContainer.querySelectorAll('.btn-qty-dec').forEach(b => b.addEventListener('click', async () => {
        const id = Number(b.dataset.id);
        const qty = Number(b.dataset.qty);
        if (qty <= 1) {
          await GameDepotAPI.carrito.eliminar(id);
        } else {
          await GameDepotAPI.carrito.actualizarCantidad(id, qty - 1);
        }
        loadCart();
      }));

      itemsContainer.querySelectorAll('.btn-qty-inc').forEach(b => b.addEventListener('click', async () => {
        const id = Number(b.dataset.id);
        const qty = Number(b.dataset.qty);
        try {
          await GameDepotAPI.carrito.actualizarCantidad(id, qty + 1);
          loadCart();
        } catch (err) {
          showToast(err.message, 'error');
        }
      }));

      itemsContainer.querySelectorAll('.btn-remove-item').forEach(b => b.addEventListener('click', async () => {
        await GameDepotAPI.carrito.eliminar(Number(b.dataset.id));
        loadCart();
      }));
    } catch (err) {
      if (err.status === 404 || (err.message || '').toLowerCase().includes('carrito no encontrado')) {
        itemsContainer.innerHTML = `<h1 class="cart-title">Tu carrito está vacío</h1><div class="empty-state">Aún no has agregado videojuegos.<br><br><a href="catalogo.html" class="btn btn-primary">Explorar catálogo</a></div>`;
        const summaryCard = document.querySelector('.cart-summary-card');
        if (summaryCard) {
          summaryCard.querySelectorAll('.summary-row span:last-child').forEach(el => { el.textContent = '$0.00 MXN'; });
          const totalEl = summaryCard.querySelector('.summary-total span:last-child');
          if (totalEl) totalEl.textContent = '$0.00 MXN';
          const payBtn = summaryCard.querySelector('.btn-primary');
          if (payBtn) payBtn.style.display = 'none';
        }
      } else {
        itemsContainer.innerHTML = `<div class="alert-box error">${escapeHtml(err.message)}</div>`;
      }
    }
  }

  loadCart();
}

// 7. CHECKOUT PASO 1 (checkout-paso1.html)
async function initCheckout1() {
  if (!window.location.pathname.endsWith('checkout-paso1.html')) return;
  if (!TokenStorage.isAuthenticated()) {
    window.location.href = 'login.html';
    return;
  }

  const user = TokenStorage.getUser();
  const nameInput = document.querySelector('.checkout-main input[type="text"]');
  const emailInput = document.querySelector('.checkout-main input[type="email"]');
  if (nameInput) nameInput.value = user?.nombre || '';
  if (emailInput) emailInput.value = user?.email || '';

  try {
    const carrito = await GameDepotAPI.carrito.obtener();
    const summaryCard = document.querySelector('.checkout-sidebar .cart-summary-card');
    if (summaryCard) {
      const rows = summaryCard.querySelectorAll('.summary-row');
      rows.forEach(r => r.remove());
      const titleEl = summaryCard.querySelector('.summary-title');
      const itemsHtml = (carrito.items || []).map(it =>
        `<div class="summary-row"><span>${escapeHtml(it.nombreVideojuego)} × ${it.cantidad}</span><span>${formatCurrency(it.subtotal)}</span></div>`
      ).join('');
      if (titleEl) titleEl.insertAdjacentHTML('afterend', itemsHtml || '<div class="summary-row"><span>Sin artículos</span><span>$0.00 MXN</span></div>');
    }
    const totalEl = document.querySelector('.summary-total span:last-child');
    if (totalEl) totalEl.textContent = formatCurrency(carrito.total);

    const continueBtn = document.querySelector('.checkout-main .btn-primary, .checkout-sidebar .btn-primary');
    if (continueBtn) {
      continueBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        continueBtn.disabled = true;
        try {
          const orden = await GameDepotAPI.ordenes.crear();
          sessionStorage.setItem('gd_current_order_id', String(orden.id));
          window.location.href = `checkout-paso2.html?ordenId=${orden.id}`;
        } catch (err) {
          showToast(err.message, 'error');
          continueBtn.disabled = false;
        }
      });
    }
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// 8. CHECKOUT PASO 2 (checkout-paso2.html)
async function initCheckout2() {
  if (!window.location.pathname.endsWith('checkout-paso2.html')) return;
  if (!TokenStorage.isAuthenticated()) {
    window.location.href = 'login.html';
    return;
  }

  const params = new URLSearchParams(window.location.search);
  let ordenId = params.get('ordenId') || sessionStorage.getItem('gd_current_order_id');

  try {
    let orden;
    if (ordenId) {
      orden = await GameDepotAPI.ordenes.detalle(ordenId);
    } else {
      orden = await GameDepotAPI.ordenes.pendiente();
      ordenId = orden?.id;
    }

    const user = TokenStorage.getUser();
    const holderInput = document.querySelector('.checkout-main input[type="text"]');
    if (holderInput) holderInput.value = (user?.nombre || '').toUpperCase();

    const summaryCard = document.querySelector('.checkout-sidebar .cart-summary-card');
    if (summaryCard && orden) {
      summaryCard.querySelectorAll('.summary-row').forEach(r => r.remove());
      const titleEl = summaryCard.querySelector('.summary-title');
      const itemsHtml = (orden.items || []).map(it =>
        `<div class="summary-row"><span>${escapeHtml(it.nombreVideojuego)} × ${it.cantidad}</span><span>${formatCurrency(it.subtotal)}</span></div>`
      ).join('');
      if (titleEl) titleEl.insertAdjacentHTML('afterend', itemsHtml);
    }

    const totalEl = document.querySelector('.summary-total span:last-child');
    if (totalEl && orden) totalEl.textContent = formatCurrency(orden.total);

    const payBtn = document.querySelector('.checkout-main .btn-success, .checkout-main .btn-primary, .checkout-sidebar .btn-success, .checkout-sidebar .btn-primary');
    if (payBtn && ordenId) {
      payBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        payBtn.disabled = true;
        try {
          await GameDepotAPI.pagos.crear(Number(ordenId));
          showToast('Pago procesado correctamente.', 'success');
          window.location.href = `confirmacion-pedido.html?ordenId=${ordenId}`;
        } catch (err) {
          showToast(err.message, 'error');
          payBtn.disabled = false;
        }
      });
    }
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// 9. CONFIRMACION (confirmacion-pedido.html)
async function initConfirmacion() {
  if (!window.location.pathname.endsWith('confirmacion-pedido.html')) return;
  if (!TokenStorage.isAuthenticated()) {
    window.location.href = 'login.html';
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const ordenId = params.get('ordenId') || sessionStorage.getItem('gd_current_order_id');
  if (!ordenId) return;

  try {
    const orden = await GameDepotAPI.ordenes.detalle(ordenId);
    const orderText = document.querySelector('.confirmation-order');
    if (orderText) orderText.textContent = `Folio de orden: ${orden.folio} · Estado: ${orden.estado}`;

    const emailText = document.querySelector('.confirmation-email');
    if (emailText) emailText.textContent = `Confirmación enviada a ${orden.usuarioEmail}`;

    const wrapper = document.querySelector('.confirmation-wrapper');
    if (wrapper && Array.isArray(orden.items)) {
      wrapper.querySelectorAll('.key-card').forEach(k => k.remove());
      const keysTitle = wrapper.querySelector('.keys-section-title');
      if (keysTitle) {
        const cardsHtml = orden.items.map(it => `
          <div class="key-card">
            <div class="key-card-header">
              <span class="key-card-platform steam">ORDEN ${escapeHtml(orden.folio)}</span>
              <span class="key-card-region">Cantidad: ${it.cantidad}</span>
            </div>
            <h3 class="key-card-game">${escapeHtml(it.nombreVideojuego)}</h3>
            <div class="key-code-box">
              <span class="key-code">Total: ${formatCurrency(it.subtotal)}</span>
              <span class="badge badge-info">${escapeHtml(orden.estadoPago)}</span>
            </div>
          </div>
        `).join('');
        keysTitle.insertAdjacentHTML('afterend', cardsHtml);
      }
      const sumTotal = wrapper.querySelector('.summary-total span:last-child');
      if (sumTotal) sumTotal.textContent = formatCurrency(orden.total);
    }

    document.querySelectorAll('.key-actions .btn').forEach(btn => {
      if (btn.textContent.toLowerCase().includes('copiar')) {
        btn.addEventListener('click', () => {
          const code = btn.closest('.key-card')?.querySelector('.key-code')?.textContent;
          if (code && navigator.clipboard) {
            navigator.clipboard.writeText(code.trim());
            showToast('Clave copiada al portapapeles.', 'success');
          }
        });
      }
    });
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// 10. PERFIL (perfil.html)
async function initPerfil() {
  if (!window.location.pathname.endsWith('perfil.html')) return;
  if (!TokenStorage.isAuthenticated()) {
    window.location.href = 'login.html';
    return;
  }

  try {
    const me = await GameDepotAPI.usuario.me();
    TokenStorage.setUser(me);

    const nameEl = document.querySelector('.profile-user-name');
    const emailEl = document.querySelector('.profile-user-email');
    const avatarEl = document.querySelector('.profile-avatar-lg');
    if (nameEl) nameEl.textContent = me.nombre;
    if (emailEl) emailEl.textContent = `${me.email} · ${me.pais || ''}`;
    if (avatarEl) avatarEl.textContent = getInitials(me.nombre);

    const logoutItem = document.querySelector('.profile-menu-item.danger');
    if (logoutItem) {
      logoutItem.addEventListener('click', (e) => {
        e.preventDefault();
        TokenStorage.clear();
        window.location.href = 'login.html';
      });
    }

    const bovedaBlock = document.getElementById('boveda');
    if (bovedaBlock) {
      bovedaBlock.querySelectorAll('.license-card').forEach(el => el.remove());
    }

    const ordersPage = await GameDepotAPI.ordenes.listar(0, 10);
    if (bovedaBlock) {
      const ordenes = Array.isArray(ordersPage?.contenido) ? ordersPage.contenido : [];
      if (ordenes.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.textContent = 'Aún no tienes licencias en tu bóveda. Tus compras completadas aparecerán aquí.';
        bovedaBlock.appendChild(empty);
      } else {
        const info = document.createElement('div');
        info.className = 'empty-state';
        info.innerHTML = `Tienes <strong>${ordenes.length}</strong> orden(es) registrada(s). Consulta sus claves desde el detalle de cada pedido.`;
        bovedaBlock.appendChild(info);
      }
    }
    const tbody = document.querySelector('.orders-table tbody');
    if (tbody && Array.isArray(ordersPage?.contenido)) {
      if (ordersPage.contenido.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">Aún no tienes órdenes registradas.</td></tr>';
      } else {
        tbody.innerHTML = ordersPage.contenido.map(o => `
          <tr>
            <td>${escapeHtml(o.folio)}</td>
            <td>${escapeHtml((o.fecha || '').toString().slice(0, 10))}</td>
            <td><span class="badge badge-info">${escapeHtml(o.estado)}</span></td>
            <td>${formatCurrency(o.total)}</td>
            <td><a href="confirmacion-pedido.html?ordenId=${o.id}" class="btn btn-ghost btn-sm">Ver detalle</a></td>
          </tr>
        `).join('');
      }
    }
  } catch (err) {
    showToast(err.message, 'error');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateHeader();
  initHome();
  initCatalogo();
  initDetalle();
  initLogin();
  initRegistro();
  initCarrito();
  initCheckout1();
  initCheckout2();
  initConfirmacion();
  initPerfil();
});
