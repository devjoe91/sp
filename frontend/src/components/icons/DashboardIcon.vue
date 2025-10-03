<!-- src/components/icons/DashboardIcon.vue -->
<script setup lang="ts">
import { LayoutDashboard } from 'lucide-vue-next'

defineProps<{
  class?: string
}>()
</script>

<template>
  <LayoutDashboard 
    :class="class" 
    aria-hidden="true"
  />
</template>

