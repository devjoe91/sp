import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AppLayout from '@/components/layout/AppLayout.vue'
import DashboardView from '@/views/DashboardView.vue'
import AboutView from '@/views/AboutView.vue'
import LoginView from '@/views/LoginView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import TopicsView from '@/views/TopicsView.vue'
import DashboardIcon from '@/components/icons/DashboardIcon.vue'
import AboutIcon from '@/components/icons/AboutIcon.vue'
import ProfileIcon from '@/components/icons/ProfileIcon.vue'
import ExamResultsView from '@/views/ExamResultsView.vue'

// Types
interface NavigationItem {
  name: string
  to: string
  icon: any
}

interface RouteMeta {
  requiresAuth?: boolean
  title?: string
  icon?: any
}

// Route Configuration
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: AppLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'dashboard',
        component: DashboardView,
        meta: {
          requiresAuth: true,
          title: 'Dashboard',
          icon: DashboardIcon
        }
      },
      {
        path: 'manage-students',
        name: 'manage students',
        component: AboutView,
        meta: {
          requiresAuth: true,
          title: 'Manage Students',
          icon: AboutIcon
        }
      },
        {
        path: 'topics',
        name: 'topics',
        component: TopicsView,
        meta: {
          requiresAuth: true,
          title: 'Topics',
          icon: ProfileIcon
        }
      },
        {
        path: 'exam-results',
        name: 'exam results',
        component: ExamResultsView,
        meta: {
          requiresAuth: true,
          title: 'Exam Results',
          icon: ProfileIcon
        }
      },
        {
        path: 'certificate-settings',
        name: 'certificate settings',
        component: ExamResultsView,
        meta: {
          requiresAuth: true,
          title: 'Certificate Settings',
          icon: ProfileIcon
        }
      },

    ]
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: {
      requiresAuth: false,
      title: 'Login'
    }
  },
  {
    path: '/500',
    name: 'server-error',
    component: () => import('@/views/ServerErrorView.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: {
      requiresAuth: false,
      title: 'Not Found'
    }
  }
]

// Router Instance
const router = createRouter({
  history: createWebHistory(process.env.VUE_APP_BASE_URL),
  routes
})

// Navigation Helper
export const getNavigationItems = (routes: RouteRecordRaw[]): NavigationItem[] => {
  const layoutRoute = routes.find(route => route.path === '/')
  if (!layoutRoute?.children) return []

  return layoutRoute.children
    .filter(route => (route.meta as RouteMeta)?.requiresAuth && route.name !== 'not-found')
    .map(route => ({
      name: (route.meta as RouteMeta)?.title || String(route.name),
      to: `/${route.path}`,
      icon: (route.meta as RouteMeta)?.icon
    }))
}

// Navigation Guards
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)

  // Check if route requires authentication
  if (requiresAuth) {
    // Check if user is authenticated
    const isAuthenticated = await authStore.checkAuth()
    
    if (!isAuthenticated) {
      // Redirect to login if not authenticated
      next({ name: 'login', query: { redirect: to.fullPath } })
      return
    }
  }

  // If user is authenticated and trying to access login page
  if (to.name === 'login' && authStore.isAuthenticated) {
    next({ name: 'home' })
    return
  }

  next()
})

export default router 