<script setup>
import { onMounted, provide } from 'vue'
import { useTodos } from '@/composables/useTodos'
import { useToast } from '@/composables/useToast'
import TodoInput from '@/components/todo/TodoInput.vue'
import TodoList from '@/components/todo/TodoList.vue'
import TodoFilter from '@/components/todo/TodoFilter.vue'
import Toast from '@/components/common/Toast.vue'

// 1. Toast 알림 로직 초기화
const { messages, notify } = useToast()

// 4. Provide: Toast 상태를 하위 모든 컴포넌트에서 쓸 수 있도록 주입
provide('toastMessages', messages)

// 1. Todo 관련 로직 초기화 (notify 콜백 전달)
const {
  state,
  isLoading,
  filteredTodos,
  fetchTodos,
  addTodo,
  toggleTodo,
  deleteTodo
} = useTodos(notify)

// 2. 생명주기 훅: 컴포넌트 마운트 시 데이터 초기 로드
onMounted(() => {
  fetchTodos()
})
</script>

<template>
  <div class="app-container">
    <h1>📝 Vue 3 Todo App</h1>

    <!-- 4. Props/Emit: Todo 추가 -->
    <TodoInput @add-todo="addTodo" />

    <!-- 4. Props/Emit: 필터 변경 -->
    <TodoFilter
      :currentFilter="state.filter"
      @change-filter="(f) => state.filter = f"
    />

    <!-- 4. Props/Emit: 목록 표시 및 삭제/토글 -->
    <TodoList
      :todos="filteredTodos"
      :isLoading="isLoading"
      @toggle-todo="toggleTodo"
      @delete-todo="deleteTodo"
    />

    <!-- Provide/Inject: 전역 알림 컴포넌트 -->
    <Toast />
  </div>
</template>

<style scoped>
.app-container {
  max-width: 600px;
  margin: 0 auto;
}
</style>
