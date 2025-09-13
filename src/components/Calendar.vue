<template>
    <div class="calendar-overlay" @click="closeCalendar">
      <div class="calendar-popup" @click.stop>
        <div class="calendar-header">
          <button class="calendar-nav-btn" @click="previousMonth" aria-label="Previous month">
            <ChevronLeftIcon class="icon" />
          </button>
          <h3 class="calendar-month">{{ formatMonthYear(currentMonth) }}</h3>
          <button class="calendar-nav-btn" @click="nextMonth" aria-label="Next month">
            <ChevronRightIcon class="icon" />
          </button>
        </div>
        <div class="calendar-grid">
          <div class="calendar-weekday" v-for="day in weekdays" :key="day">{{ day }}</div>
          <button
            v-for="date in calendarDays"
            :key="`${date.getMonth()}-${date.getDate()}`"
            class="calendar-day"
            :class="{
              'is-today': isToday(date),
              'is-selected': isSelected(date),
              'is-other-month': date.getMonth() !== currentMonth.getMonth()
            }"
            @click="selectDate(date)"
            :aria-label="`Select ${formatDate(date)}`"
          >
            {{ date.getDate() }}
          </button>
        </div>
        <div class="time-picker">
          <label class="time-label" for="due-time">Time</label>
          <input
            id="due-time"
            class="time-input"
            type="time"
            :value="newTaskDueTime"
            @input="$emit('update:newTaskDueTime', $event.target.value)"
            aria-label="Select due time"
          />
        </div>
        <div class="calendar-actions">
          <button class="calendar-clear-btn" @click="clearDate" v-if="newTaskDueDate || newTaskDueTime">Clear</button>
          <button class="calendar-save-btn" @click="saveCalendarSelection">Save</button>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { computed } from 'vue'
  import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
  import { formatMonthYear, formatDate, isToday, parseDateString, getWeekdays } from '../utils/js/dateUtils.js'
  
  const props = defineProps({
    newTaskDueDate: String,
    newTaskDueTime: String,
    selectedDate: Date,
    currentMonth: Date,
    calendarDays: Array,
  });
  
  const emit = defineEmits([
    'close-calendar',
    'previous-month',
    'next-month',
    'select-date',
    'clear-date',
    'save-calendar-selection',
    'update:newTaskDueTime'
  ]);
  
  const weekdays = getWeekdays();
  
  const isSelected = computed(() => (date) => {
    if (props.selectedDate instanceof Date) {
      return date.toDateString() === props.selectedDate.toDateString()
    }
    if (!props.newTaskDueDate) return false
    const saved = parseDateString(props.newTaskDueDate)
    if (!saved) return false
    return date.toDateString() === saved.toDateString()
  });
  
  const closeCalendar = () => emit('close-calendar');
  const previousMonth = () => emit('previous-month');
  const nextMonth = () => emit('next-month');
  const selectDate = (date) => emit('select-date', date);
  const clearDate = () => emit('clear-date');
  const saveCalendarSelection = () => emit('save-calendar-selection');
  </script>