import { createRouter, createWebHistory } from 'vue-router'
import CreateComponent from '../components/CreateComponent.vue'
import EditComponent from '../components/EditComponent.vue'
import ListComponent from '../components/ListComponent.vue'

const routes = [
  { path: '/', name: 'List', component: ListComponent },
  { path: '/create', name: 'Create', component: CreateComponent },
  { path: '/edit/:id', name: 'Edit', component: EditComponent, props: true }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router


