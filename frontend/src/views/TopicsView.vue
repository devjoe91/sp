<template>
  <div class="p-6">
    <h1 class="text-2xl font-semibold text-primary-text dark:text-primary-dark-text mb-6">
      Topics
    </h1>
    <div class="card bg-white dark:bg-gray-800 shadow-xl">
      <div class="card-body p-6">
        <div class="flex justify-end mb-4">
          <button class="btn btn-primary">Add New Topic</button>
        </div>
        <!-- Add topics list/grid here -->
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTitle } from '@/composables/ui/useTitle'
useTitle('Topics')
</script>
