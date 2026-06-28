<script setup>
import { useThemeStore } from '../stores/theme'

const theme = useThemeStore()
</script>

<template>
  <section class="card">
    <h2>Theme Store</h2>
    <p>Current mode: <strong>{{ theme.darkMode ? 'Dark' : 'Light' }}</strong></p>
    <button class="btn" @click="theme.toggleTheme()">
      Switch to {{ theme.darkMode ? 'Light' : 'Dark' }} Mode
    </button>
  </section>
</template>
