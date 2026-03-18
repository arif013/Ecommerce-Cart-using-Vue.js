import { createWebHistory, createRouter } from "vue-router";

const routes = [
    { path:'/', name:"Home", component: ()=> import("../views/Home.vue")},
    { path:'/product', name:"Products", component: ()=> import("../views/Products.vue")},
    { path:'/about', name:"About", component: ()=> import("../views/About.vue")},
    { path:'/cart', name:"Cart", component: ()=> import("../views/Cart.vue")}
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router;