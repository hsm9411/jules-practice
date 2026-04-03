<script setup>
const props = defineProps({
  todo: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['toggle', 'delete'])

const onToggle = () => {
  emit('toggle', props.todo)
}

const onDelete = () => {
  if (confirm('정말 삭제하시겠습니까?')) {
    emit('delete', props.todo.id)
  }
}
</script>

<template>
  <li class="todo-item" :class="{ completed: todo.completed }">
    <input
      type="checkbox"
      :checked="todo.completed"
      @change="onToggle"
    />
    <span>{{ todo.title }}</span>
    <button @click="onDelete" class="btn-delete">❌</button>
  </li>
</template>

<style scoped>
.btn-delete {
  background: transparent;
  padding: 5px;
}
</style>
