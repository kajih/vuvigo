<script setup lang="ts">
import { defineProps } from 'vue'
import { iconMap, type ComputerType } from '../lib/serverasset.ts'

// Props definition
const props = defineProps<{
  type: ComputerType
  name: string
  ip: string
  uptime: string
  onShutdown?: () => void
}>()
</script>

<template>
  <div class="flex items-center gap-4 p-4 border border-gray-300 rounded-xl bg-gray-100 max-w-md">
    <div class="shrink-0">
      <img :src="iconMap[type]" :alt="type" class="w-12 h-12" />
    </div>
    <div class="flex-1 text-sm">
      <p class="font-semibold text-gray-800">{{ name }}</p>
      <p class="text-gray-600">IP: {{ ip }}</p>
      <p class="text-gray-600">Uptime: {{ uptime }}</p>
    </div>
    <button
      class="bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-2 px-4 rounded-md"
      @click="props.onShutdown?.()"
    >
      Shut Down
    </button>
  </div>
</template>

<style scoped></style>
