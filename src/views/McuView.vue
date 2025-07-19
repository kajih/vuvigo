
<script setup lang="ts">
import { onMounted, ref } from "vue";
import ComputerCard from '@/components/ComputerCard.vue'

import { OpenAPI, McuService, Computer} from '@@/api-client'
const computers = ref<Computer[]>([])

OpenAPI.BASE = "http://localhost:8080"

onMounted(async () => {
  try {
    const response = await McuService.getComputers()
    console.log('Svar från servern:', response)
    computers.value = response

  } catch (error) {
    console.error('Fel vid anrop:', error)
  }
})

/*
const computers = ref<Computer[]>([
  { id: 1, type: 'pc', name: 'Office PC', ip: '192.168.1.10', uptime: '3d 2h', online: true },
  { id: 2, type: 'mcu', name: 'Design Mac', ip: '192.168.1.11', uptime: '12d 8h', online: true },
  { id: 3, type: 'skull', name: 'Pi Node', ip: '192.168.1.42', uptime: '99d 22h', online: true }
])
 */

function shutdownComputer(id: number) {
  const target = computers.value.find(c => c.id === id)
  if (target) target.online = false
}
</script>

<template>
  <div class="space-y-4">
    <TransitionGroup name="fade" tag="div">
      <div v-for="comp in computers" :key="comp.id">
        <ComputerCard v-if="comp.online"
          :type="comp.type"
          :name="comp.name"
          :ip="comp.ip"
          :uptime="comp.uptime"
          :onShutdown="() => shutdownComputer(comp.id)"
        />
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>