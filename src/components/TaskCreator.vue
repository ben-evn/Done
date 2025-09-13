<template>
    <section class="composer" aria-label="Add a new task">
      <input
        :value="newTaskText"
        @input="$emit('update:newTaskText', $event.target.value)"
        class="input"
        type="text"
        placeholder="Add a task"
        aria-label="Task text"
        maxlength="1000"
        @keyup.enter="addTask"
      />
      <select
        :value="selectedPriority"
        @change="$emit('update:selectedPriority', $event.target.value)"
        class="select"
        aria-label="Task priority"
      >
        <option disabled value="">Priority</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button
        class="calendar-btn"
        @click="toggleCalendar"
        :aria-label="newTaskDueDate ? `Due date: ${formatDueDate(newTaskDueDate)}` : 'Set due date (optional)'"
        :title="newTaskDueDate ? `Due date: ${formatDueDate(newTaskDueDate)}` : 'Set due date (optional)'"
      >
        <CalendarIcon class="icon" />
      </button>
      <button class="add-btn" @click="addTask" aria-label="Add task">
        <PlusIcon class="icon" />
      </button>
    </section>
  </template>
  
  <script setup>
  import { PlusIcon, CalendarIcon } from '@heroicons/vue/24/outline'
  import { formatDueDate } from '../utils/js/dateUtils.js' // Updated import path
  
  defineProps({
    newTaskText: String,
    selectedPriority: String,
    newTaskDueDate: String,
  });
  
  const emit = defineEmits([
    'update:newTaskText',
    'update:selectedPriority',
    'add-task',
    'toggle-calendar'
  ]);
  
  const addTask = () => emit('add-task');
  const toggleCalendar = () => emit('toggle-calendar');
  </script>