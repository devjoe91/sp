<template>
  <div class="p-6">
    <h1 class="text-2xl font-semibold text-primary-text dark:text-primary-dark-text mb-6">
      Certificate Settings
    </h1>
    <div class="card bg-white dark:bg-gray-800 shadow-xl">
      <div class="card-body p-6">
        <!-- Add certificate settings form -->
        <form @submit.prevent="saveSettings">
          <div class="space-y-4">
            <div class="form-control">
              <label class="label">Certificate Template</label>
              <input type="file" class="form-input" accept="image/*">
            </div>
            <!-- Add more settings fields -->
          </div>
          <div class="mt-6">
            <button type="submit" class="btn btn-primary">Save Settings</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTitle } from '@/composables/ui/useTitle'
useTitle('Certificate Settings')

const saveSettings = () => {
  // Implement settings save logic
}
</script>
