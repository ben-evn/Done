<template>
    <header class="topbar">
      <h1 class="title">Done.</h1>
      <button class="icon-btn" @click="toggleTheme" :aria-label="themeButtonLabel">
        <component :is="darkMode ? SunIcon : MoonIcon" class="icon" />
      </button>
    </header>
  </template>
  
  <script setup>
  import { MoonIcon, SunIcon } from '@heroicons/vue/24/outline'
  
  defineProps({
    darkMode: Boolean,
    themeButtonLabel: String,
  });
  
  const emit = defineEmits(['toggle-theme']);
  
  const toggleTheme = () => emit('toggle-theme');
  </script>