<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todo'

const todoStore = useTodoStore()
const newTodo = ref('')

function add() {
  todoStore.addTodo(newTodo.value)
  newTodo.value = ''
}
</script>

<template>
  <section class="card">
    <h2>Todo Store</h2>

    <div class="todo-stats">
      <span><strong>All:</strong> {{ todoStore.totalTodos }}</span>
      <span><strong>Pending:</strong> {{ todoStore.pendingTodos.length }}</span>
      <span><strong>Completed:</strong> {{ todoStore.completedTodos.length }}</span>
    </div>

    <form class="todo-form" @submit.prevent="add">
      <input v-model="newTodo" placeholder="New todo..." />
      <button class="btn" type="submit">Add</button>
    </form>

    <ul class="todo-list">
      <li v-for="todo in todoStore.todos" :key="todo.id" :class="{ done: todo.completed }">
        <span class="todo-title" @click="todoStore.toggleTodo(todo.id)">{{ todo.title }}</span>
        <button class="btn btn-sm btn-danger" @click="todoStore.deleteTodo(todo.id)">Delete</button>
      </li>
    </ul>
  </section>
</template>
