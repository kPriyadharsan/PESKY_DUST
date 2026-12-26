import { MotionConfig } from 'motion/react';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { appRoutes } from './routes/index.tsx';
import { CartProvider } from './state/cartStore.tsx';
import { CmsProvider } from './state/cmsStore.tsx';
import { UiProvider } from './state/uiStore.tsx';

type AppRouter = ReturnType<typeof createBrowserRouter>;

const defaultRouter = createBrowserRouter(appRoutes);

interface AppProps {
  router?: AppRouter;
}

export function App({ router = defaultRouter }: AppProps) {
  return (
    <MotionConfig reducedMotion="user">
      <UiProvider>
        <CmsProvider>
          <CartProvider>
            <RouterProvider router={router} />
          </CartProvider>
        </CmsProvider>
      </UiProvider>
    </MotionConfig>
  );
}
