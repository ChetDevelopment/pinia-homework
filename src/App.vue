

<template>
  <div class="app-shell">
    <header>
      <h1>Pinia Homework</h1>
      <nav class="tabs">
        <button
          v-for="tab in tabs"
          :key="tab"
          class="tab"
          :class="{ active: activeTab === tab }"
          @click="activeTab = tab"
        >
          {{ tab }}
        </button>
      </nav>
    </header>

    <main>
      <CounterEx v-if="activeTab === 'Counter'" />
      <UserEx v-if="activeTab === 'User'" />
      <TodoEx v-if="activeTab === 'Todo'" />
      <CartEx v-if="activeTab === 'Cart'" />
      <ThemeEx v-if="activeTab === 'Theme'" />
    </main>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useThemeStore } from './stores/theme'
import CounterEx from './components/CounterEx.vue'
import UserEx from './components/UserEx.vue'
import TodoEx from './components/TodoEx.vue'
import CartEx from './components/CartEx.vue'
import ThemeEx from './components/ThemeEx.vue'

const theme = useThemeStore()

const tabs = ['Counter', 'User', 'Todo', 'Cart', 'Theme']
const activeTab = ref('Counter')

watch(() => theme.darkMode, (val) => {
  document.documentElement.setAttribute('data-theme', val ? 'dark' : 'light')
}, { immediate: true })
</script>
