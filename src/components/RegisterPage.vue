<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
    <div class="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
      <div class="text-center mb-8">
        <ShoppingBag :size="48" class="text-indigo-600 mx-auto mb-4" />
        <h1 class="text-3xl font-bold text-gray-800">Create Account</h1>
        <p class="text-gray-600 mt-2">Join our dashboard</p>
      </div>

      <div class="space-y-4">
        <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {{ error }}
        </div>

        <div v-if="success" class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
          {{ success }}
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Name</label>
          <input
            v-model="formData.name"
            type="text"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            v-model="formData.email"
            type="email"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
          <input
            v-model="formData.password"
            type="password"
            @keypress.enter="handleSubmit"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          @click="handleSubmit"
          :disabled="loading"
          class="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {{ loading ? 'Creating Account...' : 'Register' }}
        </button>
      </div>

      <div class="mt-6 text-center">
        <button
          @click="$emit('switch-to-login')"
          class="text-indigo-600 hover:text-indigo-800"
        >
          Already have an account? Login
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ShoppingBag } from 'lucide-vue-next'
import { api } from '../services/api'

const emit = defineEmits(['register', 'switch-to-login'])

const formData = ref({
  name: '',
  email: '',
  password: ''
})

const error = ref('')
const success = ref('')
const loading = ref(false)

async function handleSubmit() {
  if (!formData.value.name || !formData.value.email || !formData.value.password) {
    error.value = 'Please fill all fields'
    return
  }

  error.value = ''
  success.value = ''
  loading.value = true

  console.log('Attempting registration with:', formData.value.email)

  try {
    const response = await api.auth.register(formData.value)
    console.log('Register response:', response)
    
    // Check different possible token field names
    const token = response.access_token || response.token || response.data?.access_token || response.data?.token
    
    if (!token) {
      console.error('No token in response:', response)
      error.value = 'Registration successful but no token received'
      loading.value = false
      return
    }

    console.log('Token received:', token)
    api.setToken(token)
    
    success.value = 'Account created! Redirecting...'
    
    // Small delay to show success message
    setTimeout(() => {
      console.log('Emitting register event')
      emit('register')
    }, 500)
    
  } catch (err) {
    console.error('Registration error:', err)
    error.value = err.message || err.error || 'Registration failed'
    loading.value = false
  }
}
</script>