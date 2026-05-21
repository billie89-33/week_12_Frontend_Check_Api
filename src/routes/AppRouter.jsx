import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import AuthLayout from '../layouts/AuthLayout'
import UserLayout from '../layouts/UserLayout'
import ProtectedRoute from './ProtectedRoute'
import DashboardPage from '../pages/admin/DashboardPage'
import LoginPage from '../pages/auth/01_LoginPage'
import RegisterPage from '../pages/auth/02_RegisterPage'
import HomePage from '../pages/user/HomePage'
import CategoryPage from '../pages/user/CategoryPage'
import ProductDetailPage from '../pages/user/ProductDetailPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <UserLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'category', element: <CategoryPage /> },
      { path: 'product/:id', element: <ProductDetailPage /> },
    ],
  },
  {
    path: '/login',
    element: <AuthLayout />,
    children: [{ index: true, element: <LoginPage /> }],
  },
  {
    path: '/register',
    element: <AuthLayout />,
    children: [{ index: true, element: <RegisterPage /> }],
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [{ index: true, element: <DashboardPage /> }],
  },
  { path: '*', element: <Navigate to='/' replace /> },
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}
