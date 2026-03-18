<script setup>
import { useCartCounterStore } from "@/stores/cart.js";
import ProductCard from "../components/ProductCards.vue";

const store = useCartCounterStore();
const { cartList, removeCartItem } = store;

console.log(`CartList in cart page`, cartList);
const removeFromCart = (id) => {
  store.removeCartItem(id);
};
</script>

<template>
  <div class="px-[40px] pt-[80px]">
    <h2 class="text-[28px] font-bold">Cart</h2>

    <div
      class="my-[10px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      <template v-if="cartList.length > 0">
        <div v-for="item in cartList">
          <ProductCard
            :key="item.id"
            :id="item.id"
            :title="item.title"
            :image="item.image"
            :price="item.price"
            :desc="item.description"
          />
          <button @click="() => removeFromCart(item.id)" class="bg-red-500 w-full text-white p-2 rounded-[10px] my-[5px]">Remove Item</button>
        </div>
      </template>
      <p v-else class="text-center text-gray-500 col-span-4">Nothing in Cart</p>
    </div>
  </div>
</template>
