<template>
  <div class="p-6">
    <h1 class="text-2xl font-semibold text-primary-text dark:text-primary-dark-text mb-6">
      Exam Results
    </h1>
    <div class="card bg-white dark:bg-gray-800 shadow-xl">
      <div class="card-body p-6">
        <!-- Add exam results content -->
        <div class="flex justify-between mb-4">
          <div class="flex gap-2">
            <input type="text" class="form-input" placeholder="Search results...">
            <button class="btn btn-secondary">Search</button>
          </div>
          <button class="btn btn-primary">Export Results</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTitle } from '@/composables/ui/useTitle'
useTitle('Exam Results')
</script>
