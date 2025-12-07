<template>
  <nav class="bg-white shadow-lg">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center gap-2">
          <ShoppingBag :size="32" class="text-indigo-600" />
          <span class="text-xl font-bold text-gray-800">E-Commerce Dashboard</span>
        </div>
        
        <div class="flex items-center gap-4">
          <span class="text-gray-700">Welcome, {{ user?.name }}</span>
          <button
            @click="$emit('logout')"
            class="flex items-center gap-2 text-red-600 hover:text-red-800"
          >
            <LogOut :size="16" /> Logout
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ShoppingBag, LogOut } from 'lucide-vue-next'

defineProps({
  user: Object
})

defineEmits(['logout'])
</script>