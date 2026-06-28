<script setup>
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
</script>

<template>
  <section class="card">
    <h2>Shopping Cart</h2>

    <div class="cart-layout">
      <div class="products">
        <h3>Products</h3>
        <div v-for="product in cart.products" :key="product.id" class="product-item">
          <span>{{ product.name }} — ${{ product.price }}</span>
          <button class="btn btn-sm" @click="cart.addToCart(product.id)">Add to Cart</button>
        </div>
      </div>

      <div class="cart-detail">
        <h3>Shopping Cart</h3>
        <p><strong>Total Items:</strong> {{ cart.totalItems }}</p>
        <p><strong>Total Price:</strong> ${{ cart.totalPrice }}</p>

        <div v-for="item in cart.cart" :key="item.id" class="cart-item">
          <span>{{ item.name }} x{{ item.quantity }} — ${{ item.price * item.quantity }}</span>
          <button class="btn btn-sm btn-danger" @click="cart.removeFromCart(item.id)">Remove</button>
        </div>

        <p v-if="cart.cart.length === 0" class="empty">Cart is empty</p>

        <button v-if="cart.cart.length" class="btn btn-reset" @click="cart.clearCart()">Clear Cart</button>
      </div>
    </div>
  </section>
</template>
