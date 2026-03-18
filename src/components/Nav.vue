<script setup>
import { RouterLink } from 'vue-router'
import { useCartCounterStore } from '@/stores/cart.js'
const fields = [
    {
        name:'Home',
        url: '/'
    },
    {
        name: 'Product',
        url: '/product'
    },
    {
        name: 'About',
        url: '/about'
    }
]

const store = useCartCounterStore()
const { count, name, increaseCart } = store;

</script>

<template>
    <div class="h-[60px] bg-blue-600 flex justify-between items-center px-[30px] lg:px-[60px] fixed w-full">
        <nav class="flex gap-[30px] text-white">
            <RouterLink
            exact-active-class="bg-blue-800 rounded-lg px-3 py-1"
            class="bg-blue-600 rounded-lg px-3 py-1 transition-colors duration-200" v-for="item in fields" :to="item.url">{{item.name}}</RouterLink>
        </nav>
        <RouterLink to='/cart' 
        exact-active-class="bg-blue-800 rounded-lg px-3 py-1"
        class="text-right text-white">Cart: {{store.count}}</RouterLink>
    </div>
</template>