<script setup>
import { useCounterStore } from '../stores/counter'

const counter = useCounterStore()
</script>

<template>
  <section class="card">
    <h2>Counter Store</h2>
    <div class="counts">
      <p><strong>Count:</strong> {{ counter.count }}</p>
      <p><strong>Double Count:</strong> {{ counter.doubleCount }}</p>
    </div>
    <div class="btn-group">
      <button class="btn" @click="counter.increment()">Increment</button>
      <button class="btn" @click="counter.decrement()">Decrement</button>
      <button class="btn btn-reset" @click="counter.reset()">Reset</button>
    </div>
  </section>
</template>
