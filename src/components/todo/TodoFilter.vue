<script setup>
// 4. Props: 부모에서 현재 필터 값을 받음
defineProps(['currentFilter'])
// 4. Emit: 부모에게 필터 변경 알림
defineEmits(['change-filter'])
</script>

<template>
  <div class="filters">
    <button
      :class="{ active: currentFilter === 'all' }"
      @click="$emit('change-filter', 'all')"
    >전체</button>
    <button
      :class="{ active: currentFilter === 'active' }"
      @click="$emit('change-filter', 'active')"
    >미완료</button>
    <button
      :class="{ active: currentFilter === 'completed' }"
      @click="$emit('change-filter', 'completed')"
    >완료</button>
  </div>
</template>
