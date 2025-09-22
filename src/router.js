import {createRouter, createWebHistory} from 'vue-router'

import Overlay from '@/components/Layout/Overlay.vue';
import Service from "../views/services/Service.vue";
import Static from "../views/Static.vue"
import Login from "@/components/Layout/Login.vue";
import Register from "@/components/Layout/Register.vue";
import Contact from "../views/Contact.vue";
import Accordion from "../views/Accordion.vue";
import Shopping from "../views/services/Shopping.vue";
import ProductDetail from "../views/services/ProductDetail.vue";
import CartPage from "../views/services/CartPage.vue";

const routes = [
    {path: '/Bar', component: Overlay},
    {path: '/', component: Static},
    {path: '/Services', component: Service},
    {path: '/Login' , component: Login},
    {path: '/Register' , component: Register},
    {path: '/ContactUs' , component: Contact},
    {path: '/Questions' , component: Accordion},
    {path: '/Shop' , component: Shopping},
    {path: '/Shop/:id' , component: ProductDetail},
    {path: '/Cart' , component: CartPage}
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (to.hash) {
            return {
                el: to.hash,
                behavior: 'smooth'
            };
        } else {
            return {
                top: 0,
                behavior: 'smooth'
            };
        }
    },
})

export default router