import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppProvider from '@/providers/AppProvider';
import { AppRoutes } from '@/routes';
import { Toaster } from 'sonner';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AppProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
        {/* Toast Notification Provider */}
        <Toaster position="top-right" richColors closeButton />
      </AppProvider>
    </ErrorBoundary>
  );
};

export default App;
