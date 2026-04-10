import { createRouter, createWebHistory } from 'vue-router'
import PropertyList from './components/PropertyList.vue'
import PropertyDetail from './components/PropertyDetail.vue'
import PropertyForm from './components/PropertyForm.vue'

const routes = [
  { path: '/', name: 'home', component: PropertyList },
  { path: '/properties/new', name: 'property-new', component: PropertyForm },
  { path: '/properties/:id', name: 'property-detail', component: PropertyDetail },
  { path: '/properties/:id/edit', name: 'property-edit', component: PropertyForm },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
