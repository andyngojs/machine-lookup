import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import SearchView from '../views/SearchView.vue';
import DetailView from '../views/DetailView.vue';
import AddView from '../views/AddView.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/add',
    name: 'add',
    component: AddView
  },
  {
    path: '/search',
    name: 'search',
    component: SearchView
  },
  {
    path: '/detail/:id',
    name: 'detail',
    component: DetailView
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
