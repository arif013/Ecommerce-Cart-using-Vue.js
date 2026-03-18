<script setup>
import { onMounted, ref } from "vue";
import ProductCard from "../components/ProductCards.vue";
import Pagination from "../components/Pagination.vue"

const dataArr = ref([]);
onMounted(async () => {
  const url = `https://fakestoreapi.com/products`;

  try {
    await fetch(url)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        dataArr.value = data;
      });
  } catch (err) {
    console.error("Something went wrong", err);
  }
});
</script>

<template>
  <div class="px-[40px] pt-[80px]">
    <h2 class="text-[28px] font-bold">Products</h2>
    <!-- // To add the pagination let's create another component <Pagination/> and pass the data from here
     and then will call the ProductCard from pagination page -->

     <Pagination  :itemsPerPage="8" :dataArr="dataArr" />
    <!-- <div
      class="my-[10px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      <ProductCard
        v-for="(item, index) in dataArr"
        :key="item.id"
        :id="item.id"
        :title="item.title"
        :image="item.image"
        :price="item.price"
        :desc="item.description"
      />
    </div> -->
  </div>
</template>
