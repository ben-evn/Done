<template>
  <div class="app" role="application">
    <Load v-if="isLoading" />

    <Header
      v-show="!isLoading"
      :dark-mode="darkMode"
      :theme-button-label="themeButtonLabel"
      @toggle-theme="toggleTheme"
    />
    <p class="subtitle" v-show="!isLoading">Less noise. More done.</p>

    <TaskCreator
      v-show="!isLoading"
      v-model:new-task-text="newTaskText"
      v-model:selected-priority="selectedPriority"
      :new-task-due-date="newTaskDueDate"
      @add-task="addTask"
      @toggle-calendar="toggleCalendar"
    />

    <Calendar
      v-if="showCalendar"
      :new-task-due-date="newTaskDueDate"
      :new-task-due-time="newTaskDueTime"
      :selected-date="selectedDate"
      :current-month="currentMonth"
      :calendar-days="calendarDays"
      @close-calendar="closeCalendar"
      @previous-month="previousMonth"
      @next-month="nextMonth"
      @select-date="selectDate"
      @clear-date="clearDate"
      @save-calendar-selection="saveCalendarSelection"
      @update:new-task-due-time="val => newTaskDueTime = val"
    />

    <EmptyMessage v-if="!isLoading && todoList.length === 0" :empty-state="emptyState" />

    <TaskList
      v-if="!isLoading && todoList.length > 0"
      :todo-list="todoList"
      :is-mobile="isMobile"
      :reveal-on-load="revealOnLoad"
      @remove-task="removeTask"
      @update-task-done="({ id, done }) => updateTaskDone(id, done)"
      @update-task-text="({ id, text }) => updateTaskText(id, text)"
    />
  </div>
  <div class="bg-gradient" aria-hidden="true" v-show="!isLoading" />
</template>

<script setup>
import { reactive, ref, computed, onMounted, watch } from 'vue'

import Calendar from './components/Calendar.vue'
import EmptyMessage from './components/EmptyMessage.vue'
import Header from './components/Header.vue'
import Load from './components/Load.vue'
import TaskCreator from './components/TaskCreator.vue'
import TaskList from './components/TaskList.vue'

import { generateEmptyState } from './utils/js/emptyMessage.js'
import {
  formatMonthYear, formatDate, parseDateString,
  isToday, formatDueDate, formatTime, formatDueDateTime,
  getCalendarDays, getWeekdays, validateDateString, validateTimeString
} from './utils/js/dateUtils.js'
import { safeLocalStorageOperation, saveTasksToLocalStorage, loadTasksFromLocalStorage, loadThemeFromLocalStorage, saveThemeToLocalStorage } from './utils/js/storage.js'
import { getPriorityLabel, sanitizeInput, blurActiveElement } from './utils/js/taskUtils.js'

const todoList = reactive([])
const newTaskText = ref('')
const selectedPriority = ref('')
const newTaskDueDate = ref('')
const newTaskDueTime = ref('')
const showCalendar = ref(false)
const selectedDate = ref(new Date())
const currentMonth = ref(new Date())
const isLoading = ref(true)
const isMobile = ref(false)
const revealOnLoad = ref(false)
const emptyState = ref(generateEmptyState())

const calendarDays = computed(() => getCalendarDays(currentMonth.value))
const weekdays = getWeekdays()

function toggleCalendar() {
  showCalendar.value = !showCalendar.value
  if (showCalendar.value && newTaskDueDate.value) {
    const parsed = parseDateString(newTaskDueDate.value)
    if (parsed) {
      selectedDate.value = parsed
      currentMonth.value = new Date(parsed)
    }
  }
}

function closeCalendar() {
  showCalendar.value = false
}

function previousMonth() {
  currentMonth.value = new Date(currentMonth.value.getFullYear(), currentMonth.value.getMonth() - 1)
}

function nextMonth() {
  currentMonth.value = new Date(currentMonth.value.getFullYear(), currentMonth.value.getMonth() + 1)
}

function selectDate(date) {
  selectedDate.value = date
}

function clearDate() {
  newTaskDueDate.value = ''
  newTaskDueTime.value = ''
  closeCalendar()
}

function saveCalendarSelection() {
  if (selectedDate.value instanceof Date) {
    const date = selectedDate.value
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    newTaskDueDate.value = `${day}-${month}-${year}`
  }
  closeCalendar()
}

function addTask() {
  const sanitizedText = sanitizeInput(newTaskText.value)
  if (!sanitizedText) return

  const taskId = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString() + Math.random().toString(36).substr(2, 9)

  const task = {
    id: taskId,
    text: sanitizedText,
    done: false,
    priority: ['high', 'medium', 'low'].includes(selectedPriority.value)
      ? selectedPriority.value
      : 'low',
    dueDate: validateDateString(newTaskDueDate.value) || null,
    dueTime: validateTimeString(newTaskDueTime.value) || null
  }

  if (todoList.length >= 1000) {
    todoList.pop()
  }

  todoList.unshift(task)
  newTaskText.value = ''
  newTaskDueDate.value = ''
  newTaskDueTime.value = ''
  blurActiveElement()
}

function removeTask(taskId) {
  const taskIndex = todoList.findIndex(task => task.id === taskId)
  if (taskIndex !== -1) {
    todoList.splice(taskIndex, 1)
  }
}

function updateTaskText(taskId, updatedText) {
  const task = todoList.find(t => t.id === taskId)
  if (task && typeof taskId === 'string' && taskId.length > 0) {
    const sanitizedText = sanitizeInput(updatedText)
    if (sanitizedText) {
      task.text = sanitizedText
    }
  }
}

function updateTaskDone(taskId, doneStatus) {
  const task = todoList.find(t => t.id === taskId)
  if (task) {
    task.done = doneStatus
  }
}

const darkMode = ref(true)
let lastToggleAt = 0
const themeButtonLabel = computed(() =>
  darkMode.value ? 'Switch to light mode' : 'Switch to dark mode'
)

function setTheme() {
  const theme = darkMode.value ? 'dark' : 'light'
  document.documentElement.setAttribute('data-theme', theme)
}

function toggleTheme() {
  const now = Date.now()
  if (now - lastToggleAt < 300) return
  lastToggleAt = now
  darkMode.value = !darkMode.value
  setTheme()
  saveThemeToLocalStorage(darkMode.value ? 'dark' : 'light')
}

onMounted(() => {
  const mq = window.matchMedia('(max-width: 600px)')
  const applyMQ = e => { isMobile.value = e.matches }
  applyMQ(mq)
  mq.addEventListener?.('change', applyMQ)

  const savedTheme = loadThemeFromLocalStorage()
  if (savedTheme === 'dark' || savedTheme === 'light') {
    darkMode.value = savedTheme === 'dark'
  } else {
    darkMode.value = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true
  }
  setTheme()

  setTimeout(() => {
    isLoading.value = false
    revealOnLoad.value = true
    setTimeout(() => { revealOnLoad.value = false }, 1600)
  }, 1000)

  const loadedTasks = loadTasksFromLocalStorage()
  if (loadedTasks) {
    todoList.push(...loadedTasks)
  }
})

watch(todoList, () => {
  saveTasksToLocalStorage(todoList)
}, { deep: true })

watch(() => todoList.length, (len) => {
  if (len === 0) emptyState.value = generateEmptyState()
})
</script>

<style>
@import './utils/css/todo.css';
</style>