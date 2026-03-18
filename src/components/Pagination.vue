<script setup>
import { ref, defineProps, computed } from "vue";
import ProductCard from "@/components/ProductCards.vue";

const props = defineProps({
  itemsPerPage: {
    type: Number,
  },
  dataArr: {
    type: Array,
    default: () => [],
  },
});

const pageNum = ref(1)
const totalPages = computed(()=> Math.ceil(props.dataArr.length/props.itemsPerPage))
console.log(`total pages:`, totalPages.value)
const nextPage = () => {
  if(pageNum.value < totalPages.value) pageNum.value++;
};
const prevPage = () => {
  if(pageNum.value > 1) pageNum.value--;
};

const wrapperArr = computed(()=>{
    let startItem = props.itemsPerPage * (pageNum.value - 1);
    return props.dataArr.slice(startItem, startItem + props.itemsPerPage)
})

console.log(`Wrapper Arr:`, wrapperArr)
</script>

<template>
  <div
    class="my-[10px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
  >
    <ProductCard
      v-for="(item, index) in wrapperArr"
      :key="item.id"
      :id="item.id"
      :title="item.title"
      :image="item.image"
      :price="item.price"
      :desc="item.description"
    />
  </div>
  <div class="flex justify-between my-[20px]">
    <button
      @click="prevPage"
      class="bg-blue-500 text-white px-[20px] py-[10px] rounded-[10px]"
    >
      Prev Page
    </button>
    <button
      @click="nextPage"
      class="bg-blue-500 text-white px-[20px] py-[10px] rounded-[10px]"
    >
      Next Page
    </button>
  </div>
</template>
