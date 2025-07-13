<template>
  <div
    class="border-1 border-b-blue-500 rounded-2xl bg-blue-700 container mx-auto text-center">
    <h2>Statusuppdateringar:</h2>
    <div>
      <ul class="border-1 border-b-blue-500 rounded-2xl bg-teal-600 container mx-auto ">
        <li v-for="(msg, index) in messages" :key="index">
          {{ msg }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, onBeforeUnmount, ref } from "vue";

const messages = ref<string[]>([]);
let eventSource: EventSource | null = null;

onMounted(() => {
  eventSource = new EventSource("http://localhost:8080/subscribe");

  eventSource.onmessage = (event: MessageEvent) => {
    messages.value.unshift(event.data);
  };

  eventSource.onerror = (error) => {
    console.error("SSE-fel:", error);
    eventSource?.close();
  };
});

onBeforeUnmount(() => {
  eventSource?.close();
});

</script>
