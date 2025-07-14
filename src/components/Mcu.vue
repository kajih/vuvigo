<script setup lang="ts">
// import { ref } from "vue";
import { type ObjectTypeName, ObjectIcons } from "../lib/ServerAsset.ts";

let typeName: ObjectTypeName = "Server";
let svgIcon = ObjectIcons[typeName];

</script>

<template>
  <div class="container bg-white border-2 border-gray-200">
    <img :src="svgIcon" class="w-16 h-16" :alt="typeName"/>
  </div>
</template>

<style scoped></style>
