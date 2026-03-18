<script setup>
import { defineProps } from 'vue'
import { useCartCounterStore } from '../stores/cart.js'

defineProps({
    id:{
        type: Number,
    },
    title:{
        type: String,
        default: 'Unlisted'
    },
    image:{
        type: String,
    },
    price: {
        type: Number,
        default: 0
    },
    desc: {
        type: String,
        default: 'Unlisted'
    }
})
// console.log({title})
const store = useCartCounterStore();
const { count, name, increaseCart } = store;
const addToCart=({title, desc, id, image})=>{
    // console.log('clicked',id)
    store.increaseCart({title, desc, id, image});
    // console.log(`Store:`,store.count)
}
</script>

<template>
    <div class="rounded-2xl shadow-md hover:shadow-xl px-[20px] py-[10px]">
        <img :src="image" class="w-[150px] h-[200px] my-[8px] mx-auto" :alt="title"/>
        <h1 class="text-sm font-semibold text-gray-800 line-clamp-2">{{title}}</h1>
        <p class="text-xs text-gray-500 line-clamp-3">{{desc}}</p>
        <button :onclick="()=>addToCart({title, desc, id, image})" class="bg-blue-500 text-white p-2 rounded-[10px] my-[5px]"> Add to Cart </button>
    </div>
</template>