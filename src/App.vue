<template>
  <div>
    <LoginPage
      v-if="!isAuthenticated && !showRegister"
      @login="handleLogin"
      @switch-to-register="showRegister = true"
    />
    
    <RegisterPage
      v-else-if="!isAuthenticated && showRegister"
      @register="handleRegister"
      @switch-to-login="showRegister = false"
    />
    
    <div v-else>
      <Navbar :user="user" @logout="handleLogout" />
      
      <div class="max-w-7xl mx-auto px-4 py-8">
        <div class="flex gap-4 mb-6">
          <button
            @click="currentPage = 'home'"
            :class="[
              'px-4 py-2 rounded-lg flex items-center gap-2',
              currentPage === 'home' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'
            ]"
          >
            <Home :size="16" /> Dashboard
          </button>
          
          <button
            @click="currentPage = 'products'"
            :class="[
              'px-4 py-2 rounded-lg flex items-center gap-2',
              currentPage === 'products' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'
            ]"
          >
            <Package :size="16" /> Products
          </button>

          <button
            @click="currentPage = 'cart'"
            :class="[
              'px-4 py-2 rounded-lg flex items-center gap-2 relative',
              currentPage === 'cart' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'
            ]"
          >
            <ShoppingCart :size="16" /> Cart
            <span v-if="cartItems.length > 0" class="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {{ cartItems.length }}
            </span>
          </button>
          
          <button
            @click="currentPage = 'orders'"
            :class="[
              'px-4 py-2 rounded-lg flex items-center gap-2',
              currentPage === 'orders' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'
            ]"
          >
            <ShoppingBag :size="16" /> Orders
          </button>
        </div>

        <DashboardHome
          v-if="currentPage === 'home'"
          :products="products"
          :orders="orders"
        />
        
        <ProductsPage
          v-else-if="currentPage === 'products'"
          :products="products"
          @refresh="fetchProducts"
          @cart-updated="fetchCart"
        />

        <CartPage
          v-else-if="currentPage === 'cart'"
          :cartItems="cartItems"
          @refresh="fetchCart"
          @order-placed="handleOrderPlaced"
        />
        
        <OrdersPage
          v-else-if="currentPage === 'orders'"
          :orders="orders"
          @refresh="fetchOrders"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Home, Package, ShoppingCart, ShoppingBag } from 'lucide-vue-next'
import { api } from './services/api'
import LoginPage from './components/LoginPage.vue'
import RegisterPage from './components/RegisterPage.vue'
import Navbar from './components/Navbar.vue'
import DashboardHome from './components/DashboardHome.vue'
import ProductsPage from './components/ProductsPage.vue'
import CartPage from './components/CartPage.vue'
import OrdersPage from './components/OrdersPage.vue'

const isAuthenticated = ref(false)
const showRegister = ref(false)
const currentPage = ref('home')
const products = ref([])
const orders = ref([])
const cartItems = ref([])
const user = ref(null)

onMounted(async () => {
  const token = api.getToken()
  if (token) {
    await fetchUserData()
  }
})

async function fetchUserData() {
  try {
    const userData = await api.auth.me()
    user.value = userData
    isAuthenticated.value = true
    
    await Promise.all([fetchProducts(), fetchOrders(), fetchCart()])
  } catch (err) {
    console.error('Auth error:', err)
    api.clearToken()
    isAuthenticated.value = false
  }
}

async function fetchProducts() {
  try {
    const data = await api.products.getAll()
    products.value = data.data || data
  } catch (err) {
    console.error('Failed to fetch products:', err)
  }
}

async function fetchOrders() {
  try {
    const data = await api.orders.getAll()
    orders.value = data.data || data
  } catch (err) {
    console.error('Failed to fetch orders:', err)
  }
}

async function fetchCart() {
  try {
    const data = await api.cart.get()
    cartItems.value = data.data || data
  } catch (err) {
    console.error('Failed to fetch cart:', err)
    cartItems.value = []
  }
}

async function handleLogin() {
  await fetchUserData()
}

async function handleRegister() {
  await fetchUserData()
}

function handleOrderPlaced() {
  fetchOrders()
  currentPage.value = 'orders'
}

async function handleLogout() {
  try {
    await api.auth.logout()
  } catch (err) {
    console.error('Logout error:', err)
  }
  
  api.clearToken()
  isAuthenticated.value = false
  user.value = null
  products.value = []
  orders.value = []
  cartItems.value = []
  currentPage.value = 'home'
}
</script>