<template>
  <div
    class="min-h-screen flex items-center justify-center bg-black text-white"
  >
    <div class="p-6 rounded-xl bg-gray-900 shadow-lg">
      <h1 class="text-3xl font-bold">Welcome to My Vite Vue App</h1>
      <nav class="text-gray-400 text-right">
        <router-link to="/">Home</router-link>
        |
        <router-link to="/mcu"> Mcu</router-link>
        |
        <router-link to="/about">About</router-link>
      </nav>
      <router-view />
    </div>
  </div>
</template>

<script lang="ts" setup></script>
