import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Architecture from '../views/Architecture.vue'
import Database from '../views/Database.vue'
import Playground from '../views/Playground.vue'
import Users from '../views/Users.vue'
import UserFlow from '../views/UserFlow.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/architecture',
    name: 'Architecture',
    component: Architecture
  },
  {
    path: '/database',
    name: 'Database',
    component: Database
  },
  {
    path: '/playground',
    name: 'Playground',
    component: Playground
  },
  {
    path: '/users',
    name: 'Users',
    component: Users
  },
  {
    path: '/user-flow',
    name: 'UserFlow',
    component: UserFlow
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
