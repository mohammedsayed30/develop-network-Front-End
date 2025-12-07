const API_BASE_URL = 'http://localhost:8000/api'

export const api = {
  getToken() {
    return localStorage.getItem('token')
  },

  setToken(token) {
    localStorage.setItem('token', token)
  },

  clearToken() {
    localStorage.removeItem('token')
  },

  async request(endpoint, options = {}) {
    const token = this.getToken()
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      })

      const data = await response.json()

      if (!response.ok) {
        if (response.status === 401) {
          throw { status: 401, message: 'Unauthorized', data }
        }
        throw data
      }

      return data
    } catch (error) {
      throw error
    }
  },

  auth: {
    register(data) {
      return api.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      })
    },

    login(data) {
      return api.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
      })
    },

    logout() {
      return api.request('/auth/logout', { method: 'POST' })
    },

    me() {
      return api.request('/auth/me')
    },
  },

  products: {
    getAll() {
      return api.request('/products')
    },

    create(data) {
      return api.request('/products', {
        method: 'POST',
        body: JSON.stringify(data),
      })
    },

    update(id, data) {
      return api.request(`/products/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      })
    },

    delete(id) {
      return api.request(`/products/${id}`, { method: 'DELETE' })
    },
  },

  cart: {
    get() {
      return api.request('/cart')
    },

    add(data) {
      return api.request('/cart', {
        method: 'POST',
        body: JSON.stringify(data),
      })
    },

    remove(id) {
      return api.request(`/cart/${id}`, { method: 'DELETE' })
    },
  },

  orders: {
    getAll() {
      return api.request('/orders')
    },

    create(data) {
      return api.request('/orders', {
        method: 'POST',
        body: JSON.stringify(data),
      })
    },

    getOne(id) {
      return api.request(`/orders/${id}`)
    },
  },
}