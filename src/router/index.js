import { createRouter, createWebHistory } from 'vue-router';
import EditWordsView from '../views/EditWordsView.vue';
import HomeView from '../views/HomeView.vue';
import WordView from '../views/WordView.vue';

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomeView,
    },
    {
        path: '/category/:category',
        name: 'WordView',
        component: WordView,
    },
    {
        path: '/edit-words',
        name: 'EditWords',
        component: EditWordsView,
    }
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

export default router;
