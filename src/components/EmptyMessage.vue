<template>
    <div class="empty" aria-live="polite">
      <div class="empty-emoji">{{ emptyState.emoji }}</div>
      <div class="empty-title">{{ emptyState.title }}</div>
      <div class="empty-desc">{{ emptyState.desc }}</div>
    </div>
  </template>
  
  <script setup>
  defineProps({
    emptyState: Object,
  });
  </script>