import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useCartCounterStore = defineStore('cartCounter', ()=>{
    const cartList = ref([])
    const count = ref(0)
    const name = ref('Shopping Cart')
    // const increaseCount = computed(()=> count.value++)
    function increaseCart({title, desc, id, image}){
        cartList.value.push({title, desc, id, image})
        count.value++;
        console.log(`Cart List:`,cartList.value)
    }
    function removeCartItem(id){
        cartList.value = cartList.value.filter(item => item.id !== id);
        count.value--;
    }

    return { count, name, increaseCart, cartList, removeCartItem }
})