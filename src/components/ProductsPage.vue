<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold text-gray-800">Products Management</h2>
      <button
        @click="openCreateModal"
        class="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
      >
        <Plus :size="16" /> Add Product
      </button>
    </div>

    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="w-full">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="product in products" :key="product.id">
            <td class="px-6 py-4">
              <div class="text-sm font-medium text-gray-900">{{ product.name }}</div>
              <div class="text-sm text-gray-500">{{ product.description }}</div>
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">${{ product.price }}</td>
            <td class="px-6 py-4 text-sm text-gray-900">{{ product.stock }}</td>
            <td class="px-6 py-4">
              <span
                :class="[
                  'px-2 py-1 text-xs rounded-full',
                  product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                ]"
              >
                {{ product.stock > 0 ? 'In Stock' : 'Out of Stock' }}
              </span>
            </td>
            <td class="px-6 py-4 text-sm flex gap-2">
              <button
                @click="openAddToCartModal(product)"
                :disabled="product.stock === 0"
                class="text-green-600 hover:text-green-900 disabled:opacity-50 disabled:cursor-not-allowed"
                title="Add to Cart"
              >
                <ShoppingCart :size="18" />
              </button>
              <button
                @click="openEditModal(product)"
                class="text-indigo-600 hover:text-indigo-900"
              >
                <Edit :size="18" />
              </button>
              <button
                @click="handleDelete(product.id)"
                class="text-red-600 hover:text-red-900"
              >
                <Trash2 :size="18" />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Product Modal (existing) -->
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    >
      <div class="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 class="text-xl font-bold mb-4">
          {{ editingProduct ? 'Edit Product' : 'Create Product' }}
        </h3>
        
        <div class="space-y-4">
          <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {{ error }}
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Name *</label>
            <input
              v-model="formData.name"
              type="text"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              v-model="formData.description"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg"
              rows="3"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Price *</label>
            <input
              v-model="formData.price"
              type="number"
              step="0.01"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Stock *</label>
            <input
              v-model="formData.stock"
              type="number"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div class="flex gap-2">
            <button
              @click="handleSubmit"
              class="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
            >
              {{ editingProduct ? 'Update' : 'Create' }}
            </button>
            <button
              @click="showModal = false"
              class="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Add to Cart Modal -->
    <AddToCartModal
      :show="showAddToCartModal"
      :product="selectedProductForCart"
      @close="showAddToCartModal = false"
      @added="handleProductAddedToCart"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Plus, Edit, Trash2, ShoppingCart } from 'lucide-vue-next'
import { api } from '../services/api'
import AddToCartModal from './AddToCartModal.vue'

const props = defineProps({
  products: Array
})

const emit = defineEmits(['refresh', 'cart-updated'])

const showModal = ref(false)
const editingProduct = ref(null)
const formData = ref({
  name: '',
  description: '',
  price: '',
  stock: ''
})
const error = ref('')

const showAddToCartModal = ref(false)
const selectedProductForCart = ref(null)

function openCreateModal() {
  editingProduct.value = null
  formData.value = {
    name: '',
    description: '',
    price: '',
    stock: ''
  }
  error.value = ''
  showModal.value = true
}

function openEditModal(product) {
  editingProduct.value = product
  formData.value = {
    name: product.name,
    description: product.description || '',
    price: product.price,
    stock: product.stock
  }
  error.value = ''
  showModal.value = true
}

function openAddToCartModal(product) {
  selectedProductForCart.value = product
  showAddToCartModal.value = true
}

function handleProductAddedToCart() {
  emit('cart-updated')
}

async function handleSubmit() {
  if (!formData.value.name || !formData.value.price || !formData.value.stock) {
    error.value = 'Please fill required fields'
    return
  }

  try {
    if (editingProduct.value) {
      await api.products.update(editingProduct.value.id, formData.value)
    } else {
      await api.products.create(formData.value)
    }
    
    showModal.value = false
    editingProduct.value = null
    formData.value = { name: '', description: '', price: '', stock: '' }
    error.value = ''
    emit('refresh')
  } catch (err) {
    error.value = 'Operation failed: ' + (err.message || 'Unknown error')
  }
}

async function handleDelete(id) {
  if (!confirm('Are you sure you want to delete this product?')) return
  
  try {
    await api.products.delete(id)
    emit('refresh')
  } catch (err) {
    alert('Delete failed')
  }
}
</script>