import { lazy, Suspense, type ReactNode } from 'react'
import { Navigate, useRoutes } from 'react-router-dom'
import { AuthLayout } from '@/app/layouts/AuthLayout'
import { MainLayout } from '@/app/layouts/MainLayout'
import { GuestRoute } from '@/app/router/GuestRoute'
import { ProtectedRoute } from '@/app/router/ProtectedRoute'
import { Spinner } from '@/shared/components/Spinner/Spinner'
import { ROUTES } from '@/shared/constants/routes'

const HomePage = lazy(() =>
  import('@/features/properties/pages/HomePage').then((m) => ({ default: m.HomePage })),
)
const PropertiesPage = lazy(() =>
  import('@/features/properties/pages/PropertiesPage').then((m) => ({
    default: m.PropertiesPage,
  })),
)
const PropertyDetailPage = lazy(() =>
  import('@/features/properties/pages/PropertyDetailPage').then((m) => ({
    default: m.PropertyDetailPage,
  })),
)
const CreatePropertyPage = lazy(() =>
  import('@/features/properties/pages/CreatePropertyPage').then((m) => ({
    default: m.CreatePropertyPage,
  })),
)
const FavoritesPage = lazy(() =>
  import('@/features/favorites/pages/FavoritesPage').then((m) => ({
    default: m.FavoritesPage,
  })),
)
const ProfilePage = lazy(() =>
  import('@/features/profile/pages/ProfilePage').then((m) => ({ default: m.ProfilePage })),
)
const LoginPage = lazy(() =>
  import('@/features/auth/pages/LoginPage').then((m) => ({ default: m.LoginPage })),
)
const RegisterPage = lazy(() =>
  import('@/features/auth/pages/RegisterPage').then((m) => ({ default: m.RegisterPage })),
)

function Lazy({ children }: { children: ReactNode }) {
  return <Suspense fallback={<Spinner />}>{children}</Suspense>
}

export function AppRouter() {
  return useRoutes([
    {
      element: <MainLayout />,
      children: [
        {
          path: ROUTES.home,
          element: (
            <Lazy>
              <HomePage />
            </Lazy>
          ),
        },
        {
          path: ROUTES.properties,
          element: (
            <Lazy>
              <PropertiesPage />
            </Lazy>
          ),
        },
        {
          path: ROUTES.propertyDetail,
          element: (
            <Lazy>
              <PropertyDetailPage />
            </Lazy>
          ),
        },
        {
          element: <ProtectedRoute />,
          children: [
            {
              path: ROUTES.favorites,
              element: (
                <Lazy>
                  <FavoritesPage />
                </Lazy>
              ),
            },
            {
              path: ROUTES.profile,
              element: (
                <Lazy>
                  <ProfilePage />
                </Lazy>
              ),
            },
          ],
        },
        {
          element: <ProtectedRoute roles={['agent']} />,
          children: [
            {
              path: ROUTES.createProperty,
              element: (
                <Lazy>
                  <CreatePropertyPage />
                </Lazy>
              ),
            },
          ],
        },
      ],
    },
    {
      element: <AuthLayout />,
      children: [
        {
          element: <GuestRoute />,
          children: [
            {
              path: ROUTES.login,
              element: (
                <Lazy>
                  <LoginPage />
                </Lazy>
              ),
            },
            {
              path: ROUTES.register,
              element: (
                <Lazy>
                  <RegisterPage />
                </Lazy>
              ),
            },
          ],
        },
      ],
    },
    {
      path: '*',
      element: <Navigate to={ROUTES.home} replace />,
    },
  ])
}
