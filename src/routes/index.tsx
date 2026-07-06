import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import PageLoader from '@/pages/PageLoader';
import Products from '@/pages/Products';

// Lazy loading pages
const NotFound = React.lazy(() => import('@/pages/NotFound'));
const ProductDetails = React.lazy(() => import('@/pages/ProductDetails'));

// Lazy loading Layouts
const MainLayout = React.lazy(() => import('@/layouts/MainLayout'));



export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes with MainLayout */}
        <Route
          path="/"
          element={<Navigate to={ROUTES.PRODUCTS} replace />}
        />
        <Route
          path={ROUTES.PRODUCTS}
          element={
            <MainLayout>
              <Products />
            </MainLayout>
          }
        />
        <Route
          path={ROUTES.PRODUCT_DETAILS}
          element={
            <MainLayout>
              <ProductDetails />
            </MainLayout>
          }
        />

        {/* Fallback 404 Route */}
        <Route
          path={ROUTES.NOT_FOUND}
          element={
            <NotFound />
          }
        />
        <Route path="*" element={<Navigate to={ROUTES.NOT_FOUND} replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
