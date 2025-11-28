const products = [
  {
    id: "lw-hoodie",
    name: "Худи Northwave",
    price: 4200,
    category: "Унисекс",
    sizes: ["S", "M", "L", "XL"],
    colors: ["черный", "графит"],
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    tag: "новинка",
  },
  {
    id: "lw-shell",
    name: "Tech-куртка Slate",
    price: 8900,
    category: "Мужчинам",
    sizes: ["M", "L", "XL"],
    colors: ["серый", "оливковый"],
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
    tag: "лимит",
  },
  {
    id: "lw-dress",
    name: "Трикотажное платье Sand",
    price: 6500,
    category: "Женщинам",
    sizes: ["XS", "S", "M", "L"],
    colors: ["молочный", "карамель"],
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=80",
    tag: "хит",
  },
  {
    id: "lw-cargo",
    name: "Карго брюки Desert",
    price: 5200,
    category: "Унисекс",
    sizes: ["S", "M", "L"],
    colors: ["хаки", "черный"],
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80&sat=-50",
    tag: "карго",
  },
  {
    id: "lw-run-set",
    name: "Спортивный сет Air",
    price: 4800,
    category: "Спорт",
    sizes: ["S", "M", "L"],
    colors: ["синий", "черный"],
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    tag: "спорт",
  },
  {
    id: "lw-linen",
    name: "Льняная рубашка Mist",
    price: 3600,
    category: "Мужчинам",
    sizes: ["S", "M", "L"],
    colors: ["белый", "голубой"],
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80",
    tag: "лето",
  },
  {
    id: "lw-vest",
    name: "Стеганый жилет Drift",
    price: 7300,
    category: "Спорт",
    sizes: ["M", "L", "XL"],
    colors: ["серый", "графит"],
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80&sat=-40",
    tag: "тепло",
  },
  {
    id: "lw-tee",
    name: "Футболка Minimal",
    price: 1900,
    category: "Базовые",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["белый", "черный"],
    image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=900&q=80",
    tag: "база",
  },
  {
    id: "lw-pants",
    name: "Широкие брюки Mocha",
    price: 5400,
    category: "Женщинам",
    sizes: ["S", "M", "L"],
    colors: ["мокко", "черный"],
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80&sat=-20",
    tag: "новинка",
  },
  {
    id: "lw-coat",
    name: "Пальто Cityline",
    price: 11200,
    category: "Унисекс",
    sizes: ["M", "L", "XL"],
    colors: ["графит", "молочный"],
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80&sat=-10",
    tag: "капсула",
  },
];

const filters = {
  category: "all",
  size: "all",
  color: "all",
};

const CART_KEY = "lumiwear-cart";

document.addEventListener("DOMContentLoaded", () => {
  loadFragment("header-placeholder", "header.html").then(syncCartCount);
  loadFragment("footer-placeholder", "footer.html");
  initPage();
});

async function loadFragment(slotId, file) {
  const slot = document.getElementById(slotId);
  if (!slot) return;
  try {
    const response = await fetch(file);
    const html = await response.text();
    slot.innerHTML = html;
    if (slotId === "header-placeholder") {
      syncCartCount();
    }
  } catch (error) {
    console.error("Не удалось загрузить фрагмент:", file, error);
  }
}

function initPage() {
  setupFilters();
  renderProducts(products);
  renderMiniCart();
  renderCartPage();
  renderCollections();
  decorateLookbook();
}

function setupFilters() {
  const categorySelect = document.getElementById("filter-category");
  const sizeSelect = document.getElementById("filter-size");
  const colorSelect = document.getElementById("filter-color");
  const resetButton = document.getElementById("reset-filters");

  const handler = () => {
    filters.category = categorySelect?.value ?? "all";
    filters.size = sizeSelect?.value ?? "all";
    filters.color = colorSelect?.value ?? "all";
    applyFilters();
  };

  categorySelect?.addEventListener("change", handler);
  sizeSelect?.addEventListener("change", handler);
  colorSelect?.addEventListener("change", handler);
  resetButton?.addEventListener("click", () => {
    if (categorySelect) categorySelect.value = "all";
    if (sizeSelect) sizeSelect.value = "all";
    if (colorSelect) colorSelect.value = "all";
    filters.category = "all";
    filters.size = "all";
    filters.color = "all";
    applyFilters();
  });
}

function applyFilters() {
  const filtered = products.filter((product) => {
    const byCategory = filters.category === "all" || product.category === filters.category;
    const bySize = filters.size === "all" || product.sizes.includes(filters.size);
    const byColor = filters.color === "all" || product.colors.includes(filters.color);
    return byCategory && bySize && byColor;
  });
  renderProducts(filtered);
}

function renderProducts(list = []) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = "";
  const fragment = document.createDocumentFragment();

  list.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <span class="product-tag">${product.tag || "новое"}</span>
      <div class="product-image" style="background-image:url('${product.image}')"></div>
      <div class="product-meta">
        <div class="product-top">
          <h3 class="product-title">${product.name}</h3>
          <div class="product-price">${formatPrice(product.price)}</div>
        </div>
        <div class="product-info">${product.category} • Цвета: ${product.colors.join(", ")} • Размеры: ${product.sizes.join(", ")}</div>
        <button class="btn primary" data-id="${product.id}">В корзину</button>
      </div>
    `;
    card.querySelector("button").addEventListener("click", () => {
      addToCart(product.id);
      syncCartCount();
      renderMiniCart();
    });
    fragment.appendChild(card);
  });

  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Нет товаров под выбранные фильтры.";
    fragment.appendChild(empty);
  }

  grid.appendChild(fragment);
  const count = document.getElementById("product-count");
  if (count) count.textContent = `${list.length} товаров`;
}

function formatPrice(value) {
  return value.toLocaleString("ru-RU") + " ₽";
}

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
  syncCartCount();
  renderMiniCart();
  renderCartPage();
}

function updateQuantity(productId, qty) {
  const cart = getCart();
  const item = cart.find((c) => c.id === productId);
  if (!item) return;
  item.qty = Math.max(1, qty);
  saveCart(cart);
  renderMiniCart();
  renderCartPage();
  syncCartCount();
}

function enrichCart() {
  return getCart()
    .map((line) => {
      const product = products.find((p) => p.id === line.id);
      return product ? { ...line, product } : null;
    })
    .filter(Boolean);
}

function cartTotals(items) {
  const subtotal = items.reduce((acc, line) => acc + line.product.price * line.qty, 0);
  const count = items.reduce((acc, line) => acc + line.qty, 0);
  return { subtotal, count };
}

function syncCartCount() {
  const { count } = cartTotals(enrichCart());
  const badge = document.getElementById("header-cart-count");
  if (badge) badge.textContent = count;
}

function renderMiniCart() {
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!container || !totalEl) return;

  const items = enrichCart();
  container.innerHTML = "";
  if (items.length === 0) {
    container.innerHTML = `<p class="cart-empty">Корзина пока пуста. Добавьте что-то из каталога.</p>`;
  } else {
    items.forEach((line) => {
      const row = document.createElement("div");
      row.className = "cart-line";
      row.innerHTML = `
        <div>
          <div class="cart-name">${line.product.name}</div>
          <div class="cart-meta">${line.qty} шт · ${formatPrice(line.product.price)}</div>
        </div>
        <button class="btn" data-remove="${line.product.id}">—</button>
      `;
      row.querySelector("button").addEventListener("click", () => removeFromCart(line.product.id));
      container.appendChild(row);
    });
  }

  const { subtotal } = cartTotals(items);
  totalEl.textContent = formatPrice(subtotal);
  syncCartCount();
}

function renderCartPage() {
  const wrap = document.getElementById("cart-page");
  if (!wrap) return;

  const table = document.getElementById("cart-page-items");
  const totalEl = document.getElementById("cart-page-total");
  table.innerHTML = "";

  const items = enrichCart();
  if (items.length === 0) {
    table.innerHTML = `<div class="empty-state">Корзина пустая. Перейдите в каталог, чтобы выбрать вещи.</div>`;
  } else {
    items.forEach((line) => {
      const row = document.createElement("div");
      row.className = "cart-row";
      row.innerHTML = `
        <div>
          <div class="cart-name">${line.product.name}</div>
          <div class="muted">${line.product.category}</div>
        </div>
        <div class="muted">Цвета: ${line.product.colors.join(", ")}</div>
        <div class="muted">Размеры: ${line.product.sizes.join(", ")}</div>
        <div>
          <div class="qty-control">
            <button aria-label="минус" data-minus="${line.product.id}">-</button>
            <input type="number" min="1" value="${line.qty}" data-qty="${line.product.id}">
            <button aria-label="плюс" data-plus="${line.product.id}">+</button>
          </div>
        </div>
        <div>
          <div class="product-price">${formatPrice(line.product.price * line.qty)}</div>
          <button class="btn" data-remove="${line.product.id}">Убрать</button>
        </div>
      `;
      table.appendChild(row);
    });
  }

  attachCartPageEvents();
  const { subtotal } = cartTotals(items);
  if (totalEl) totalEl.textContent = formatPrice(subtotal);
}

function attachCartPageEvents() {
  document.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => removeFromCart(btn.getAttribute("data-remove")));
  });

  document.querySelectorAll("[data-plus]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-plus");
      const input = document.querySelector(`input[data-qty="${id}"]`);
      const next = Number(input.value || 1) + 1;
      input.value = next;
      updateQuantity(id, next);
    });
  });

  document.querySelectorAll("[data-minus]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-minus");
      const input = document.querySelector(`input[data-qty="${id}"]`);
      const next = Math.max(1, Number(input.value || 1) - 1);
      input.value = next;
      updateQuantity(id, next);
    });
  });

  document.querySelectorAll("input[data-qty]").forEach((input) => {
    input.addEventListener("change", () => {
      const id = input.getAttribute("data-qty");
      const value = Math.max(1, Number(input.value || 1));
      input.value = value;
      updateQuantity(id, value);
    });
  });
}

function renderCollections() {
  const container = document.getElementById("collections");
  if (!container) return;
  const picks = [
    { title: "Capsule City", text: "Лаконичные образы на каждый день с плотными фактурами и чистыми линиями.", label: "новая капсула" },
    { title: "Move Light", text: "Техничные ткани, влагостойкая отделка и дышащие мембраны для спорта.", label: "спорт" },
    { title: "Base Layers", text: "Базовые футболки и лонгсливы, которые работают в любом луке.", label: "база" },
  ];
  container.innerHTML = "";
  picks.forEach((item) => {
    const card = document.createElement("div");
    card.className = "collection-card";
    card.innerHTML = `
      <div class="collection-label">${item.label}</div>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
      <a class="btn" href="catalog.html">Смотреть</a>
    `;
    container.appendChild(card);
  });
}

function decorateLookbook() {
  const container = document.getElementById("lookbook");
  if (!container) return;
  const items = [
    { title: "Город после дождя", text: "Комбинация стеганого жилета и карго с водоотталкивающей пропиткой.", tag: "outdoor" },
    { title: "Офис без дресс-кода", text: "Льняная рубашка, широкие брюки и базовая футболка — минимализм без скуки.", tag: "smart casual" },
    { title: "Утро на пробежке", text: "Легкий спортивный сет, который дышит и сушится за минуты.", tag: "спорт" },
  ];
  container.innerHTML = "";
  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "lookbook-card";
    card.innerHTML = `
      <div class="chip">${item.tag}</div>
      <h3>${item.title}</h3>
      <p class="muted">${item.text}</p>
    `;
    container.appendChild(card);
  });
}
