<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800">Shopping Cart</h2>
      <button
        v-if="cartItems.length > 0"
        @click="showCheckoutModal = true"
        class="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2"
      >
        <ShoppingCart :size="20" />
        Checkout
      </button>
    </div>

    <div v-if="cartItems.length === 0" class="bg-white rounded-lg shadow p-12 text-center">
      <ShoppingCart :size="64" class="mx-auto text-gray-300 mb-4" />
      <h3 class="text-xl font-semibold text-gray-600 mb-2">Your cart is empty</h3>
      <p class="text-gray-500">Add some products to get started!</p>
    </div>

    <div v-else class="bg-white rounded-lg shadow overflow-hidden">
      <table class="w-full">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subtotal</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="item in cartItems" :key="item.id">
            <td class="px-6 py-4">
              <div class="text-sm font-medium text-gray-900">{{ item.product.name }}</div>
              <div class="text-sm text-gray-500">{{ item.product.description }}</div>
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">${{ item.product.price }}</td>
            <td class="px-6 py-4 text-sm text-gray-900">{{ item.quantity }}</td>
            <td class="px-6 py-4 text-sm font-semibold text-gray-900">
              ${{ (item.product.price * item.quantity).toFixed(2) }}
            </td>
            <td class="px-6 py-4 text-sm">
              <button
                @click="handleRemoveItem(item.id)"
                class="text-red-600 hover:text-red-900"
              >
                <Trash2 :size="18" />
              </button>
            </td>
          </tr>
        </tbody>
        <tfoot class="bg-gray-50">
          <tr>
            <td colspan="3" class="px-6 py-4 text-right text-sm font-semibold text-gray-900">
              Total:
            </td>
            <td class="px-6 py-4 text-sm font-bold text-indigo-600 text-lg">
              ${{ cartTotal.toFixed(2) }}
            </td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>

    <!-- Checkout Modal -->
    <div
      v-if="showCheckoutModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    >
      <div class="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 class="text-xl font-bold mb-4">Checkout</h3>
        
        <div class="space-y-4">
          <div v-if="checkoutError" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {{ checkoutError }}
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Delivery Address *</label>
            <textarea
              v-model="checkoutData.address"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg"
              rows="3"
              placeholder="Enter your delivery address"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
            <input
              v-model="checkoutData.phone"
              type="tel"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="Enter your phone number"
            />
          </div>

          <div class="bg-gray-50 p-4 rounded-lg">
            <div class="flex justify-between mb-2">
              <span class="text-gray-600">Items:</span>
              <span class="font-semibold">{{ cartItems.length }}</span>
            </div>
            <div class="flex justify-between text-lg font-bold text-indigo-600">
              <span>Total:</span>
              <span>${{ cartTotal.toFixed(2) }}</span>
            </div>
          </div>

          <div class="flex gap-2">
            <button
              @click="handleCheckout"
              :disabled="checkoutLoading"
              class="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {{ checkoutLoading ? 'Processing...' : 'Place Order' }}
            </button>
            <button
              @click="showCheckoutModal = false"
              :disabled="checkoutLoading"
              class="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ShoppingCart, Trash2 } from 'lucide-vue-next'
import { api } from '../services/api'

const props = defineProps({
  cartItems: Array
})

const emit = defineEmits(['refresh', 'order-placed'])

const showCheckoutModal = ref(false)
const checkoutData = ref({
  address: '',
  phone: ''
})
const checkoutError = ref('')
const checkoutLoading = ref(false)

const cartTotal = computed(() => {
  return props.cartItems.reduce((total, item) => {
    return total + (item.product.price * item.quantity)
  }, 0)
})

async function handleRemoveItem(itemId) {
  if (!confirm('Remove this item from cart?')) return
  
  try {
    await api.cart.remove(itemId)
    emit('refresh')
  } catch (err) {
    alert('Failed to remove item')
  }
}

async function handleCheckout() {
  if (!checkoutData.value.address || !checkoutData.value.phone) {
    checkoutError.value = 'Please fill in all required fields'
    return
  }

  checkoutError.value = ''
  checkoutLoading.value = true

  try {
    const response = await api.orders.create(checkoutData.value)
    
    showCheckoutModal.value = false
    checkoutData.value = { address: '', phone: '' }
    
    alert(`Order placed successfully! Order #${response.order_number || response.data?.order_number}`)
    
    emit('refresh')
    emit('order-placed')
  } catch (err) {
    checkoutError.value = err.message || 'Failed to place order'
  } finally {
    checkoutLoading.value = false
  }
}
</script>