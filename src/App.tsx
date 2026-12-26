import { MotionConfig } from 'motion/react';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { appRoutes } from './routes/index.tsx';

type AppRouter = ReturnType<typeof createBrowserRouter>;

const defaultRouter = createBrowserRouter(appRoutes);

interface AppProps {
  router?: AppRouter;
}

export function App({ router = defaultRouter }: AppProps) {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  );
}
