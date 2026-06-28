<script setup>
import { useUserStore } from '../stores/user'

const user = useUserStore()
</script>

<template>
  <section class="card">
    <h2>User Store</h2>
    <div class="user-info">
      <p><strong>Name:</strong> {{ user.name }}</p>
      <p><strong>Age:</strong> {{ user.age }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
    </div>
    <form class="user-form" @submit.prevent>
      <input v-model="user.name" placeholder="Name" @input="user.updateName(user.name)" />
      <input v-model.number="user.age" type="number" placeholder="Age" @input="user.updateAge(user.age)" />
      <input v-model="user.email" type="email" placeholder="Email" @input="user.updateEmail(user.email)" />
    </form>
  </section>
</template>
