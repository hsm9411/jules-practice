// Mocking axios and simple test logic
const assert = (condition, message) => {
  if (!condition) {
    console.error('❌ Failed: ' + message)
    process.exit(1)
  }
  console.log('✅ Passed: ' + message)
}

// 간단한 할 일 필터링 로직 테스트 (핵심 요구사항)
const mockTodos = [
  { id: 1, title: 'Todo 1', completed: true },
  { id: 2, title: 'Todo 2', completed: false },
  { id: 3, title: 'Todo 3', completed: false },
]

const filterTodos = (todos, filter) => {
  if (filter === 'active') return todos.filter(t => !t.completed)
  if (filter === 'completed') return todos.filter(t => t.completed)
  return todos
}

console.log('--- 필터링 로직 테스트 ---')
assert(filterTodos(mockTodos, 'all').length === 3, '전체 필터링 3개 항목 확인')
assert(filterTodos(mockTodos, 'active').length === 2, '미완료 필터링 2개 항목 확인')
assert(filterTodos(mockTodos, 'completed').length === 1, '완료 필터링 1개 항목 확인')

// 전개 연산자를 이용한 객체/배열 업데이트 로직 테스트
console.log('--- 데이터 업데이트 로직 테스트 (전개 연산자) ---')
const initialTodo = { id: 1, title: 'Old Title', completed: false }
const updates = { completed: true }
const updatedTodo = { ...initialTodo, ...updates }

assert(updatedTodo.completed === true, '객체 업데이트(토글) 확인')
assert(updatedTodo.title === 'Old Title', '객체 필드 병합 확인')

const list = [initialTodo]
const newList = [...list, { id: 2, title: 'New Todo', completed: false }]
assert(newList.length === 2, '배열 전개 연산자를 이용한 항목 추가 확인')

console.log('--- 모든 테스트 통과! ---')
