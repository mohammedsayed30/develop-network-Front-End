<template>
  <div>
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Total Products</p>
            <p class="text-3xl font-bold text-indigo-600 mt-2">{{ products.length }}</p>
          </div>
          <Package :size="48" class="text-indigo-600" />
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Total Orders</p>
            <p class="text-3xl font-bold text-green-600 mt-2">{{ orders.length }}</p>
          </div>
          <ShoppingCart :size="48" class="text-green-600" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Package, ShoppingCart } from 'lucide-vue-next'

defineProps({
  products: Array,
  orders: Array
})
</script>