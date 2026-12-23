const API_BASE = 'http://localhost:4000/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const msg =
      data?.message?.message ||
      (Array.isArray(data?.message) ? data.message.join(', ') : data?.message) ||
      `Request failed (${res.status})`;
    throw new Error(typeof msg === 'string' ? msg : JSON.stringify(msg));
  }

  return data;
}

export function fetchProducts() {
  return request('/products');
}

export function createProduct(payload) {
  return request('/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchCart() {
  return request('/cart');
}

export function addToCart(item) {
  return request('/cart', {
    method: 'POST',
    body: JSON.stringify({
      productId: Number(item.id ?? item.productId),
      name: item.name,
      price: Number(item.price),
      quantity: item.quantity ?? 1,
    }),
  });
}

export function registerUser(payload) {
  return request('/users/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function loginUser(payload) {
  return request('/users/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchOrders() {
  return request('/orders');
}

export function checkoutOrder(payload) {
  return request('/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}