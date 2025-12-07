<template>
  <div>
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Orders Management</h2>

    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="w-full">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order #</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Items</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="order in orders" :key="order.id">
            <td class="px-6 py-4 text-sm font-medium text-gray-900">
              {{ order.order_number }}
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">${{ order.total }}</td>
            <td class="px-6 py-4 text-sm text-gray-900">
              {{ order.items?.length || 0 }} items
            </td>
            <td class="px-6 py-4 text-sm text-gray-500">
              {{ new Date(order.created_at).toLocaleDateString() }}
            </td>
            <td class="px-6 py-4 text-sm">
              <button
                @click="viewOrder(order)"
                class="text-indigo-600 hover:text-indigo-900 flex items-center gap-1"
              >
                <Eye :size="16" /> View
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Order Details Modal -->
    <div
      v-if="selectedOrder"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    >
      <div class="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h3 class="text-xl font-bold mb-4">Order Details</h3>
        
        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-gray-600">Order Number</p>
              <p class="font-semibold">{{ selectedOrder.order_number }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-600">Total</p>
              <p class="font-semibold">${{ selectedOrder.total }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-600">Address</p>
              <p class="font-semibold">{{ selectedOrder.address }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-600">Phone</p>
              <p class="font-semibold">{{ selectedOrder.phone }}</p>
            </div>
          </div>

          <div>
            <p class="text-sm text-gray-600 mb-2">Items</p>
            <div class="border rounded-lg divide-y">
              <div
                v-for="(item, idx) in selectedOrder.items"
                :key="idx"
                class="p-3 flex justify-between"
              >
                <div>
                  <p class="font-medium">{{ item.product_name }}</p>
                  <p class="text-sm text-gray-600">Qty: {{ item.quantity }}</p>
                </div>
                <p class="font-semibold">${{ item.price }}</p>
              </div>
            </div>
          </div>

          <button
            @click="selectedOrder = null"
            class="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Eye } from 'lucide-vue-next'

defineProps({
  orders: Array
})

const selectedOrder = ref(null)

function viewOrder(order) {
  selectedOrder.value = order
}
</script>