<script setup>
import HelloWorld from "./components/HelloWorld.vue";
import Products from "./views/Products.vue";
import Nav from "./components/Nav.vue";
import { RouterView } from "vue-router"
</script>

<template>
  <!-- <HelloWorld /> -->
  <!-- <h1 class="text-[20px]">Hi there </h1> -->
  <Nav />
  <!-- <Products /> -->
   <RouterView/>
</template>
