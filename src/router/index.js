import VueRouter from "vue-router";
import Vue from "vue";
import TheLogin from "@/views/TheLogin.vue";
import TheDySolution from "@/views/TheDySolution.vue";
import TheGlassWindowLogin from "@/views/TheGlassWindowLogin.vue";

Vue.use(VueRouter)

const routes = [
	{path: '/', component: TheDySolution},
	{path: '/login', component: TheLogin},
	{path: '/glass-login', component: TheGlassWindowLogin}
]

const router = new VueRouter({routes})
export default router
