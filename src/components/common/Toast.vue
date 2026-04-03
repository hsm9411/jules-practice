<script setup>
import { inject } from 'vue'

// 4. Inject: App.vue에서 provide한 toastMessages를 가져옴
const toastMessages = inject('toastMessages')
</script>

<template>
  <div class="toast-container">
    <div
      v-for="msg in toastMessages"
      :key="msg.id"
      class="toast"
      :class="msg.type"
    >
      {{ msg.text }}
    </div>
  </div>
</template>

<style scoped>
/* Toast 스타일 (main.css에 이미 정의됨) */
</style>
