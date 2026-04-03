<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add-todo'])
const title = ref('')

const handleAdd = () => {
  if (!title.value.trim()) return
  // 4. Emit: 부모 컴포넌트로 데이터 전달
  emit('add-todo', title.value)
  title.value = ''
}
</script>

<template>
  <div class="todo-input">
    <input
      type="text"
      v-model="title"
      placeholder="새로운 할 일을 입력하세요..."
      @keyup.enter="handleAdd"
    />
    <button @click="handleAdd" class="btn-add">추가</button>
  </div>
</template>
