<script setup lang="ts">
import { defineProps, ref } from 'vue'
import { iconMap, type ComputerType } from '../lib/serverasset.ts'

// Props definition
const props = defineProps<{
  type: ComputerType
  name: string
  ip: string
  uptime: string
  onShutdown?: () => void
}>()

const showModal = ref(false)

function openModal() {
  showModal.value = true
}
function closeModal() {
  showModal.value = false
}

</script>

<template>
  <div class="flex items-center gap-4 p-4 border border-gray-300 rounded-xl bg-gray-100 max-w-md"
       @click="openModal">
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

  <!-- Modal rendered via Teleport -->
  <Teleport to="body">
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white text-black p-6 rounded-xl shadow-lg max-w-md w-full relative">
        <h2 class="text-xl font-bold mb-4">Modal Title</h2>
        <p>This modal is teleported into <code>body</code>.</p>
        <button
          class="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          @click="closeModal"
        >
          Close
        </button>
      </div>
    </div>
  </Teleport>
</template>

<style scoped></style>
