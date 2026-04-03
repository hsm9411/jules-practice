import { reactive, toRefs } from 'vue'

export function useToast() {
  const state = reactive({
    messages: [] // { id: number, text: string, type: string }
  })

  const notify = (text, type = 'info') => {
    const id = Date.now()
    state.messages.push({ id, text, type })

    // 3초 후 자동 삭제
    setTimeout(() => {
      remove(id)
    }, 3000)
  }

  const remove = (id) => {
    state.messages = state.messages.filter(m => m.id !== id)
  }

  return {
    ...toRefs(state),
    notify,
    remove
  }
}
