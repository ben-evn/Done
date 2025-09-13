<template>
    <li class="item" :class="task.priority" :style="staggerStyle">
      <div class="left">
        <input
          type="checkbox"
          class="checkbox"
          :checked="task.done"
          @change="$emit('update-task-done', { id: task.id, done: $event.target.checked })"
          :aria-label="`Mark ${task.text} as done`"
        />
  
        <div class="task-content">
          <template v-if="isMobile">
            <div class="text mobile-text" :class="{ done: task.done }" :aria-label="`Task: ${task.text}`">
              {{ task.text }}
            </div>
            <div v-if="task.dueDate" class="due-date mobile-due-date">
              <CalendarIcon class="calendar-icon" />
              <span class="due-date-text">
                <template v-if="formattedDueDateTime.dateLabel">
                  {{ formattedDueDateTime.dateLabel }}
                  <span
                    v-if="formattedDueDateTime.timeLabel"
                    class="mid-dot"
                    aria-hidden="true"
                  ></span>
                  <span
                    v-if="formattedDueDateTime.timeLabel"
                    class="due-time"
                  >
                    {{ formattedDueDateTime.timeLabel }}
                  </span>
                </template>
              </span>
            </div>
          </template>
  
          <template v-else>
            <span class="text" :class="{ done: task.done }" :aria-label="`Task: ${task.text}`">
              {{ task.text }}
            </span>
            <div v-if="task.dueDate" class="due-date">
              <CalendarIcon class="calendar-icon" />
              <span class="due-date-text">
                <template v-if="formattedDueDateTime.dateLabel">
                  {{ formattedDueDateTime.dateLabel }}
                  <span
                    v-if="formattedDueDateTime.timeLabel"
                    class="mid-dot"
                    aria-hidden="true"
                  ></span>
                  <span
                    v-if="formattedDueDateTime.timeLabel"
                    class="due-time"
                  >
                    {{ formattedDueDateTime.timeLabel }}
                  </span>
                </template>
              </span>
            </div>
          </template>
        </div>
      </div>
      <div class="right">
        <span
          v-if="!isMobile"
          class="pill"
          :class="task.priority"
        >
          {{ getPriorityLabel(task.priority) }}
        </span>
        <span
          v-else
          class="priority-mobile"
          :class="task.priority"
        >
          {{ getPriorityLabel(task.priority) }}
        </span>
  
        <button
          class="icon-btn"
          @click="$emit('remove-task', task.id)"
          :aria-label="`Delete ${task.text}`"
        >
          <TrashIcon class="icon" />
        </button>
      </div>
    </li>
  </template>
  
  <script setup>
  import { computed } from 'vue';
  import { TrashIcon, CalendarIcon } from '@heroicons/vue/24/outline';
  import { formatDueDateTime } from '../utils/js/dateUtils.js';
  import { getPriorityLabel } from '../utils/js/taskUtils.js';
  
  const props = defineProps({
    task: Object,
    isMobile: Boolean,
    index: Number,
  });
  
  defineEmits(['remove-task', 'update-task-done']);
  
  const formattedDueDateTime = computed(() =>
    formatDueDateTime(props.task.dueDate, props.task.dueTime)
  );
  
  const staggerStyle = computed(() => {
    const baseMs = 100;
    const stepMs = 100;
    const delay = baseMs + props.index * stepMs;
    return { animationDelay: `${delay}ms` };
  });
  </script>