import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

let nextId = 1

export const useTodoStore = defineStore('todo', () => {
  const todos = ref([])

  const completedTodos = computed(() => todos.value.filter(t => t.completed))
  const pendingTodos = computed(() => todos.value.filter(t => !t.completed))
  const totalTodos = computed(() => todos.value.length)

  function addTodo(title) {
    if (!title.trim()) return
    todos.value.push({ id: nextId++, title: title.trim(), completed: false })
  }

  function deleteTodo(id) {
    todos.value = todos.value.filter(t => t.id !== id)
  }

  function toggleTodo(id) {
    const todo = todos.value.find(t => t.id === id)
    if (todo) todo.completed = !todo.completed
  }

  return { todos, completedTodos, pendingTodos, totalTodos, addTodo, deleteTodo, toggleTodo }
})
