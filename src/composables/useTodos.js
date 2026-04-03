import { ref, reactive, computed } from 'vue'
import todoService from '@/services/todoService'

export function useTodos(notify) {
  // 1. ref: 원시값(로딩 상태 등) 제어
  const isLoading = ref(false)
  const error = ref(null)

  // 2. reactive: 배열/객체 등 복잡한 상태 제어
  const state = reactive({
    todos: [],
    filter: 'all' // all | active | completed
  })

  // GET: 목록 조회
  // async/await를 사용한 비동기 처리 실습
  const fetchTodos = async () => {
    isLoading.value = true
    try {
      state.todos = await todoService.getTodos()
    } catch (err) {
      error.value = '목록을 불러오는데 실패했습니다.'
      notify?.('에러: ' + error.value)
    } finally {
      isLoading.value = false
    }
  }

  // POST: 추가
  const addTodo = async (title) => {
    if (!title.trim()) return

    const newTodo = {
      id: Date.now().toString(),
      title,
      completed: false
    }

    try {
      const addedTodo = await todoService.addTodo(newTodo)
      // 3. 전개 연산자(...): 배열 업데이트
      state.todos = [...state.todos, addedTodo]
      notify?.('새로운 할 일이 추가되었습니다!')
    } catch (err) {
      notify?.('추가 실패: ' + err.message)
    }
  }

  // PATCH: 토글
  const toggleTodo = async (todo) => {
    try {
      const updated = await todoService.updateTodo(todo.id, { completed: !todo.completed })
      // 3. 전개 연산자(...): 객체 업데이트
      state.todos = state.todos.map(t =>
        t.id === todo.id ? { ...t, ...updated } : t
      )
    } catch (err) {
      notify?.('상태 변경 실패: ' + err.message)
    }
  }

  // DELETE: 삭제
  const deleteTodo = async (id) => {
    try {
      await todoService.deleteTodo(id)
      state.todos = state.todos.filter(t => t.id !== id)
      notify?.('할 일이 삭제되었습니다.')
    } catch (err) {
      notify?.('삭제 실패: ' + err.message)
    }
  }

  // 필터링된 목록 (computed)
  const filteredTodos = computed(() => {
    if (state.filter === 'active') return state.todos.filter(t => !t.completed)
    if (state.filter === 'completed') return state.todos.filter(t => t.completed)
    return state.todos
  })

  return {
    ...toRefs(state), // reactive 객체의 프로퍼티를 ref로 변환하여 반환 (필요시)
    state,
    isLoading,
    error,
    filteredTodos,
    fetchTodos,
    addTodo,
    toggleTodo,
    deleteTodo
  }
}

// Vue 3의 reactive 유틸리티인 toRefs를 사용하기 위해 helper import
import { toRefs } from 'vue'
