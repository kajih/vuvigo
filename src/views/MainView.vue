<script setup lang="ts">
import FirstComponent from "../components/FirstComponent.vue";
import SseListener from "../components/SseListener.vue";
</script>

<template>
  <div class="border rounded-xl border-gray-600">
    <h2 class="text-center">Home View</h2>
    <FirstComponent />
    <SseListener />
  </div>
</template>
