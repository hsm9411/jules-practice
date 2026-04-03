<script setup>
import TodoItem from './TodoItem.vue'

// 4. Props: 부모에서 할 일 목록과 로딩 상태를 받음
defineProps(['todos', 'isLoading'])
const emit = defineEmits(['toggle-todo', 'delete-todo'])
</script>

<template>
  <div class="todo-list-container">
    <div v-if="isLoading" class="loading">로딩 중...</div>

    <ul v-else class="todo-list">
      <!-- 3. v-for: 목록 렌더링 -->
      <TodoItem
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
        @toggle="(t) => $emit('toggle-todo', t)"
        @delete="(id) => $emit('delete-todo', id)"
      />
    </ul>

    <div v-if="!isLoading && todos.length === 0" class="empty">
      할 일이 없습니다.
    </div>
  </div>
</template>

<style scoped>
.loading, .empty {
  text-align: center;
  padding: 20px;
  color: #666;
}
</style>
