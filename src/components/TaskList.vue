<template>
    <transition-group
      name="list"
      tag="ul"
      class="list"
      :class="{ 'initial-reveal': revealOnLoad }"
    >
      <TaskItem
        v-for="(task, index) in todoList"
        :key="task.id"
        :task="task"
        :is-mobile="isMobile"
        :index="index"
        @remove-task="(id) => $emit('remove-task', id)"
        @update-task-done="(payload) => $emit('update-task-done', payload)"
      />
    </transition-group>
  </template>
  
  <script setup>
  import TaskItem from './TaskItem.vue';
  
  defineProps({
    todoList: Array,
    isMobile: Boolean,
    revealOnLoad: Boolean,
  });
  
  defineEmits(['remove-task', 'update-task-done']);
  </script>