import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const name = ref('John Doe')
  const age = ref(25)
  const email = ref('john@example.com')

  function updateName(val) {
    name.value = val
  }

  function updateAge(val) {
    age.value = Number(val)
  }

  function updateEmail(val) {
    email.value = val
  }

  return { name, age, email, updateName, updateAge, updateEmail }
})
