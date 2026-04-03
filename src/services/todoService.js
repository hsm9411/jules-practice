import apiClient from './axios'

const todoService = {
  // GET: 모든 할 일 목록 가져오기
  async getTodos() {
    try {
      const response = await apiClient.get('/todos')
      return response.data
    } catch (error) {
      throw error
    }
  },

  // POST: 새로운 할 일 추가하기
  async addTodo(todo) {
    try {
      const response = await apiClient.post('/todos', todo)
      return response.data
    } catch (error) {
      throw error
    }
  },

  // PUT/PATCH: 할 일 수정하기 (id에 해당하는 항목 업데이트)
  async updateTodo(id, updates) {
    try {
      const response = await apiClient.patch(`/todos/${id}`, updates)
      return response.data
    } catch (error) {
      throw error
    }
  },

  // DELETE: 할 일 삭제하기
  async deleteTodo(id) {
    try {
      await apiClient.delete(`/todos/${id}`)
      return id
    } catch (error) {
      throw error
    }
  },
}

export default todoService
