<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
  >
    <div class="bg-white rounded-lg p-6 w-full max-w-md">
      <h3 class="text-xl font-bold mb-4">Add to Cart</h3>
      
      <div class="space-y-4">
        <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {{ error }}
        </div>

        <div>
          <p class="text-sm text-gray-600 mb-2">Product</p>
          <p class="font-semibold text-gray-900">{{ product.name }}</p>
          <p class="text-sm text-gray-500">{{ product.description }}</p>
        </div>

        <div>
          <p class="text-sm text-gray-600 mb-2">Price</p>
          <p class="font-semibold text-gray-900">${{ product.price }}</p>
        </div>

        <div>
          <p class="text-sm text-gray-600 mb-2">Available Stock</p>
          <p class="font-semibold" :class="product.stock > 0 ? 'text-green-600' : 'text-red-600'">
            {{ product.stock }} units
          </p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Quantity *</label>
          <input
            v-model.number="quantity"
            type="number"
            min="1"
            :max="product.stock"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
        </div>

        <div class="flex gap-2">
          <button
            @click="handleAddToCart"
            :disabled="loading || product.stock === 0"
            class="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            {{ loading ? 'Adding...' : 'Add to Cart' }}
          </button>
          <button
            @click="$emit('close')"
            :disabled="loading"
            class="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { api } from '../services/api'

const props = defineProps({
  show: Boolean,
  product: Object
})

const emit = defineEmits(['close', 'added'])

const quantity = ref(1)
const error = ref('')
const loading = ref(false)

watch(() => props.show, (newVal) => {
  if (newVal) {
    quantity.value = 1
    error.value = ''
  }
})

async function handleAddToCart() {
  if (quantity.value < 1 || quantity.value > props.product.stock) {
    error.value = `Please enter a quantity between 1 and ${props.product.stock}`
    return
  }

  error.value = ''
  loading.value = true

  try {
    await api.cart.add({
      product_id: props.product.id,
      quantity: quantity.value
    })
    
    emit('added')
    emit('close')
  } catch (err) {
    error.value = err.message || 'Failed to add to cart'
  } finally {
    loading.value = false
  }
}
</script>