const API_URL = ''

async function request(path, options = {}) {
  const headers = new Headers(options.headers)
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const accessToken = localStorage.getItem('accessToken')
  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`)
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  })
  const body = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(body?.detail || body?.message || 'Request failed')
  }
  return body
}

export function registerUser(payload) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function loginUser(payload) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function loginAdmin(payload) {
  return request('/auth/admin-login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function fetchProducts() {
  return request('/products')
}

export function addProduct(payload) {
  return request('/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateProduct(productId, payload) {
  return request(`/products/${productId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function addToCart(payload) {
  return request('/cart', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function fetchCart() {
  return request('/cart')
}

export function updateCartItem(cartItemId, payload) {
  return request(`/cart/${cartItemId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function removeCartItem(cartItemId) {
  return request(`/cart/${cartItemId}`, {
    method: 'DELETE',
  })
}

